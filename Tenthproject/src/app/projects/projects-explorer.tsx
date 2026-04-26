"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Building2, MapPin, Search } from "lucide-react";
import type { DeskRow, FounderPreview } from "@/lib/data/desks";
import { deskSlug } from "@/lib/data/desks";
import { INDUSTRY_OPTIONS, listingFormatLabel, meetingModeLabel } from "@/lib/field-options";
import { founderInitials } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function kindLabel(d: DeskRow) {
  const k = (d.listing_kind || "project").toLowerCase();
  if (k === "roadshow") return "路演";
  return "項目";
}

type Props = { desks: DeskRow[]; founderMap: Record<string, FounderPreview> };

export function ProjectsExplorer({ desks, founderMap }: Props) {
  const [q, setQ] = useState("");
  const [industry, setIndustry] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return desks.filter((d) => {
      if (industry) {
        const inds = d.industries || [];
        if (!inds.some((x) => x === industry)) return false;
      }
      if (!needle) return true;
      const blob = [d.name, d.pitch, d.expectations, d.role_types_summary].filter(Boolean).join(" ").toLowerCase();
      return blob.includes(needle);
    });
  }, [desks, q, industry]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">探索潛力項目</h1>
          <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
            瀏覽正在招募中的團隊與機會；與 DeskerHK 應用程式共用帳戶，資料即時同步。使用搜尋與行業篩選更快找到適合你的項目。
          </p>
        </div>
        <Button asChild size="lg" className="h-11 w-full shrink-0 shadow-soft lg:w-auto">
          <Link href="/projects/new">發佈您的項目與願景</Link>
        </Button>
      </div>

      <div className="flex flex-col gap-4 rounded-xl border border-border/80 bg-card p-4 shadow-soft sm:flex-row sm:flex-wrap sm:items-end">
        <div className="min-w-0 flex-1 space-y-2">
          <Label htmlFor="project-search" className="text-xs text-muted-foreground">
            搜尋
          </Label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input
              id="project-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="標題、簡介、尋找方向…"
              className="h-11 pl-9"
            />
          </div>
        </div>
        <div className="w-full space-y-2 sm:w-52">
          <Label htmlFor="project-industry" className="text-xs text-muted-foreground">
            行業
          </Label>
          <select
            id="project-industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">全部</option>
            {INDUSTRY_OPTIONS.map((o) => (
              <option key={o.value} value={o.label}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted-foreground">沒有符合條件的項目。試試其他關鍵字或重設篩選。</p>
      ) : (
        <ul className="grid gap-6 md:grid-cols-2">
          {filtered.map((d) => {
            const slug = deskSlug(d);
            const founder = founderMap[d.founder_id];
            const displayName = founder?.display_name || founder?.username || "創辦人";
            const initials = founderInitials(founder?.display_name, founder?.username);
            const formatShort = d.listing_format ? listingFormatLabel(d.listing_format) : null;
            const firstIndustry = (d.industries && d.industries[0]) || null;
            return (
              <li key={d.id}>
                <Card className="h-full border-border/80 bg-card shadow-soft transition-shadow duration-300 hover:shadow-glow">
                  <CardHeader className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/12 text-sm font-bold text-primary"
                        aria-hidden
                      >
                        {initials}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-muted-foreground">創辦人</p>
                        <p className="truncate text-sm font-semibold text-foreground">{displayName}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge>{kindLabel(d)}</Badge>
                      {d.listing_stage ? (
                        <Badge variant="outline" className="font-normal">
                          {d.listing_stage}
                        </Badge>
                      ) : null}
                      <Badge variant="secondary" className="bg-muted font-normal text-muted-foreground">
                        {meetingModeLabel(d.location_mode) || "—"}
                      </Badge>
                      {formatShort ? (
                        <Badge variant="outline" className="max-w-[200px] truncate font-normal" title={formatShort}>
                          {formatShort}
                        </Badge>
                      ) : null}
                      {firstIndustry ? (
                        <Badge variant="outline" className="font-normal">
                          {firstIndustry}
                        </Badge>
                      ) : null}
                    </div>
                    <CardTitle className="text-balance text-xl leading-snug sm:text-2xl">{d.name}</CardTitle>
                    <CardDescription className="line-clamp-3 text-base leading-relaxed">{d.pitch}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-muted-foreground">
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                        <span className="text-foreground">{d.region || "—"}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                        <span className="line-clamp-1 text-foreground">{(d.industries || []).join("、") || "—"}</span>
                      </span>
                    </div>
                    <p>
                      <span className="font-medium text-foreground">尋找：</span>
                      {d.expectations || "—"}
                    </p>
                  </CardContent>
                  <CardFooter className="flex flex-col gap-2 sm:flex-row sm:gap-2">
                    <Button variant="secondary" size="sm" className="min-h-10 w-full border border-border bg-muted/50 sm:w-auto" asChild>
                      <Link href={`/projects/${slug}`}>深入了解</Link>
                    </Button>
                    <Button size="sm" className="min-h-10 w-full shadow-soft sm:w-auto" asChild>
                      <Link href={`/projects/${slug}/apply`}>申請加入</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
