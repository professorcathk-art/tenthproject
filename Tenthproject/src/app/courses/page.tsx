import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Vibe Coding 課程",
  description:
    "Tenth Project Vibe Coding：Lifetime Plan、實戰工作坊與社群；完整時間表、課程大綱、導師背景與結帳說明。",
};

export default function CoursesPage() {
  return (
    <div className="mx-auto min-w-0 max-w-3xl">
      <div className="rounded-2xl border border-[#81c784]/30 bg-gradient-to-b from-[#001a0d] to-[#003d20] p-6 text-[#e8f5e9] shadow-[0_4px_40px_rgba(0,0,0,0.25)] sm:p-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#81c784]">Tenth Project</p>
        <h1 className="mt-3 text-balance text-center text-2xl font-bold leading-tight text-white sm:text-3xl">
          Vibe Coding 課程 + 社群
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-relaxed text-[#c8e6c9] sm:text-base">
          完整介紹含時間表、必修大綱、工作坊與 Q&amp;A、導師背景、Lifetime 福利，以及 Stripe 結帳入口。
        </p>
        <div className="mt-6 rounded-lg border border-[#ffc107]/40 bg-gradient-to-r from-[#ffd700]/90 to-[#ffed4e]/90 px-4 py-3 text-center text-sm font-semibold text-[#001a0d]">
          🔥 Lifetime 終身價 · 一次付費解鎖未來更新
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            asChild
            size="lg"
            className="min-h-12 w-full bg-gradient-to-br from-[#2e7d32] to-[#1b5e20] font-semibold text-white shadow-lg hover:from-[#388e3c] hover:to-[#2e7d32] sm:w-auto"
          >
            <Link href="/courses/vibe-coding">查看完整課程頁</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="min-h-12 w-full border-[#81c784]/50 bg-transparent text-[#c8e6c9] hover:bg-[#81c784]/10 hover:text-white sm:w-auto"
          >
            <Link href="/activities">免費分享會登記</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
