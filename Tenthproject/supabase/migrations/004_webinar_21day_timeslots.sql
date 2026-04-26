-- 《21天造出AI工具站分享會》— 公開時段 + 登記（與既有 tp_* 表並存）
-- 時段可於後台管理；名額以 spots_taken 與 RPC 鎖定維護。

BEGIN;

CREATE TABLE IF NOT EXISTS public.tp_webinar_timeslots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    label TEXT NOT NULL,
    starts_at TIMESTAMPTZ NOT NULL,
    capacity INT NOT NULL DEFAULT 100,
    spots_taken INT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT tp_webinar_timeslots_capacity_chk CHECK (capacity >= 1 AND capacity <= 10000),
    CONSTRAINT tp_webinar_timeslots_spots_chk CHECK (spots_taken >= 0 AND spots_taken <= capacity + 1000)
);

CREATE TABLE IF NOT EXISTS public.tp_webinar_slot_registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timeslot_id UUID NOT NULL REFERENCES public.tp_webinar_timeslots (id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT tp_webinar_reg_name_chk CHECK (char_length(trim(name)) >= 1),
    CONSTRAINT tp_webinar_reg_email_chk CHECK (char_length(trim(email)) >= 3),
    CONSTRAINT tp_webinar_reg_wa_chk CHECK (char_length(trim(whatsapp)) >= 4)
);

CREATE UNIQUE INDEX IF NOT EXISTS tp_webinar_slot_reg_slot_email_lower
    ON public.tp_webinar_slot_registrations (timeslot_id, (lower(trim(email))));

CREATE OR REPLACE FUNCTION public.tp_webinar_spots_after_ins()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    UPDATE public.tp_webinar_timeslots
    SET spots_taken = spots_taken + 1,
        updated_at = NOW()
    WHERE id = NEW.timeslot_id;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.tp_webinar_spots_after_del()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    UPDATE public.tp_webinar_timeslots
    SET spots_taken = GREATEST(0, spots_taken - 1),
        updated_at = NOW()
    WHERE id = OLD.timeslot_id;
    RETURN OLD;
END;
$$;

DROP TRIGGER IF EXISTS tr_tp_webinar_reg_ai ON public.tp_webinar_slot_registrations;
CREATE TRIGGER tr_tp_webinar_reg_ai
    AFTER INSERT ON public.tp_webinar_slot_registrations
    FOR EACH ROW
    EXECUTE FUNCTION public.tp_webinar_spots_after_ins();

DROP TRIGGER IF EXISTS tr_tp_webinar_reg_ad ON public.tp_webinar_slot_registrations;
CREATE TRIGGER tr_tp_webinar_reg_ad
    AFTER DELETE ON public.tp_webinar_slot_registrations
    FOR EACH ROW
    EXECUTE FUNCTION public.tp_webinar_spots_after_del();

CREATE OR REPLACE FUNCTION public.tp_webinar_try_register(
    p_timeslot_id uuid,
    p_name text,
    p_email text,
    p_whatsapp text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_cap int;
    v_taken int;
    v_start timestamptz;
    v_active boolean;
BEGIN
    p_name := trim(p_name);
    p_email := lower(trim(p_email));
    p_whatsapp := trim(p_whatsapp);

    IF length(p_name) < 1 THEN
        RETURN jsonb_build_object('ok', false, 'error', '請填寫姓名。');
    END IF;

    IF length(p_email) < 3 OR position('@' IN p_email) < 2 THEN
        RETURN jsonb_build_object('ok', false, 'error', '請填寫有效電郵。');
    END IF;

    IF length(p_whatsapp) < 6 THEN
        RETURN jsonb_build_object('ok', false, 'error', '請填寫有效 WhatsApp。');
    END IF;

    SELECT capacity, spots_taken, starts_at, is_active
    INTO v_cap, v_taken, v_start, v_active
    FROM public.tp_webinar_timeslots
    WHERE id = p_timeslot_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'error', '所選時段不存在。');
    END IF;

    IF NOT v_active THEN
        RETURN jsonb_build_object('ok', false, 'error', '此時段暫停登記。');
    END IF;

    IF v_start <= NOW() THEN
        RETURN jsonb_build_object('ok', false, 'error', '此時段已過期。');
    END IF;

    IF v_taken >= v_cap THEN
        RETURN jsonb_build_object('ok', false, 'error', '此時段名額已滿。');
    END IF;

    INSERT INTO public.tp_webinar_slot_registrations (timeslot_id, name, email, whatsapp)
    VALUES (p_timeslot_id, p_name, p_email, p_whatsapp);

    RETURN jsonb_build_object('ok', true, 'error', NULL::text);
EXCEPTION
    WHEN unique_violation THEN
        RETURN jsonb_build_object('ok', false, 'error', '此電郵已登記過此時段。');
END;
$$;

ALTER TABLE public.tp_webinar_timeslots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tp_webinar_slot_registrations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "tp_webinar_timeslots public read bookable" ON public.tp_webinar_timeslots;
CREATE POLICY "tp_webinar_timeslots public read bookable"
    ON public.tp_webinar_timeslots
    FOR SELECT
    USING (
        is_active = true
        AND starts_at > NOW()
        AND spots_taken < capacity
    );

-- 禁止直接讀寫登記表（僅能透過 SECURITY DEFINER RPC 寫入）
DROP POLICY IF EXISTS "tp_webinar_regs no select" ON public.tp_webinar_slot_registrations;
CREATE POLICY "tp_webinar_regs no select"
    ON public.tp_webinar_slot_registrations
    FOR SELECT
    USING (false);

DROP POLICY IF EXISTS "tp_webinar_regs no insert" ON public.tp_webinar_slot_registrations;
CREATE POLICY "tp_webinar_regs no insert"
    ON public.tp_webinar_slot_registrations
    FOR INSERT
    WITH CHECK (false);

DROP POLICY IF EXISTS "tp_webinar_regs no update" ON public.tp_webinar_slot_registrations;
CREATE POLICY "tp_webinar_regs no update"
    ON public.tp_webinar_slot_registrations
    FOR UPDATE
    USING (false);

DROP POLICY IF EXISTS "tp_webinar_regs no delete" ON public.tp_webinar_slot_registrations;
CREATE POLICY "tp_webinar_regs no delete"
    ON public.tp_webinar_slot_registrations
    FOR DELETE
    USING (false);

REVOKE ALL ON FUNCTION public.tp_webinar_try_register(uuid, text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.tp_webinar_try_register(uuid, text, text, text) TO anon, authenticated;

COMMENT ON TABLE public.tp_webinar_timeslots IS 'Webinar / 活動登記可選時段（後台 service role 維護）';
COMMENT ON TABLE public.tp_webinar_slot_registrations IS '活動登記紀錄；寫入請用 tp_webinar_try_register RPC';

COMMIT;
