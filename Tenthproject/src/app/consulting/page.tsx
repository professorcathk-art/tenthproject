import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "AI 顧問服務" };

const services = [
  "AI 策略諮詢",
  "流程盤點",
  "自動化設計",
  "AI Agent 落地",
  "內部工具開發",
  "團隊工作坊／培訓",
  "月度顧問合約",
];

export default function ConsultingPage() {
  return (
    <div className="space-y-12">
      <section className="max-w-3xl space-y-4">
        <h1 className="text-3xl font-bold">AI Agent 與流程自動化顧問</h1>
        <p className="text-lg text-muted-foreground">
          由朱 Sir 與 Chris 提供服務，幫你把 AI、流程、作業方式與自動化真正落地。
        </p>
        <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
          <li>我們不只談概念，而是協助盤點、設計與交付</li>
          <li>流程盤點、自動化設計、內部工具與 agents</li>
          <li>適合創辦人、公司與團隊節省時間與成本</li>
        </ul>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/consulting/book">預約通話</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">提交查詢</Link>
          </Button>
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold">服務類型</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {services.map((s) => (
            <Card key={s} className="border-border/80 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">{s}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">按需求組合提案與報價。</CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
