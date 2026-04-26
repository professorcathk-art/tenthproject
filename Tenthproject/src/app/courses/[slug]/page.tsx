import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { VibeCodingCourseLanding } from "@/components/courses/vibe-coding-course-landing";

const SLUG = "vibe-coding";

export const metadata: Metadata = {
  title: "Vibe Coding 課程+社群 Lifetime Plan",
  description:
    "項目導向學習 × AI：21 天從零打造可盈利海外工具站。Cursor、Supabase、Vercel、Stripe。朱Sir × Chris Lau。",
};

type Props = { params: { slug: string } };

export default function CourseDetailPage({ params }: Props) {
  if (params.slug !== SLUG) notFound();
  return <VibeCodingCourseLanding slug={params.slug} />;
}
