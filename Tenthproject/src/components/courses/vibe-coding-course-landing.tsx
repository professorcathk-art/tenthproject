import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const shell = "rounded-2xl border border-[#81c784]/25 bg-gradient-to-b from-[#001a0d] to-[#003d20] p-3 text-[#e8f5e9] shadow-[0_4px_40px_rgba(0,0,0,0.35)] sm:p-4";
const section = cn(
  "mb-5 rounded-[10px] border border-[#81c784]/30 bg-gradient-to-br from-[rgba(27,94,32,0.35)] to-[rgba(46,125,50,0.22)] p-5 shadow-[0_2px_15px_rgba(129,199,132,0.1)] sm:p-6 sm:mb-6"
);
const sectionTitle = "border-b-2 border-[#4caf50] pb-2 text-lg font-semibold text-[#81c784] sm:text-xl";
const infoBox =
  "my-4 rounded-md border-l-4 border-[#4caf50] bg-[rgba(129,199,132,0.1)] px-4 py-3 text-sm leading-relaxed text-[#c8e6c9]";
const tableWrap = "my-4 overflow-hidden rounded-lg bg-black/30";
const th = "bg-gradient-to-br from-[#2e7d32] to-[#388e3c] px-3 py-3 text-left text-xs font-semibold text-white sm:px-4 sm:text-sm";
const td = "border-b border-[#81c784]/20 px-3 py-3 text-xs text-[#e8f5e9] sm:px-4 sm:text-sm";
const highlightCard =
  "mb-4 rounded-lg border-l-4 border-[#66bb6a] bg-gradient-to-br from-[rgba(27,94,32,0.45)] to-[rgba(46,125,50,0.35)] p-4 shadow-[0_2px_10px_rgba(102,187,106,0.12)] transition-transform duration-300 hover:translate-x-1 hover:shadow-[0_4px_20px_rgba(102,187,106,0.2)]";
const subCard =
  "my-3 rounded-lg border border-[#81c784]/40 bg-gradient-to-br from-[rgba(129,199,132,0.15)] to-[rgba(102,187,106,0.12)] p-4";
const credBlock =
  "my-4 rounded-[10px] bg-gradient-to-br from-[#1b5e20] to-[#2e7d32] p-5 text-white shadow-[0_4px_20px_rgba(46,125,50,0.35)]";

function ScheduleTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className={tableWrap}>
      <table className="w-full border-collapse text-left">
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h} className={th}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, i) => (
            <tr key={i} className="transition-colors hover:bg-[rgba(129,199,132,0.08)] last:[&>td]:border-b-0">
              {cells.map((c, j) => (
                <td key={j} className={cn(td, i === rows.length - 1 && "border-b-0")}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function VibeCodingCourseLanding({ slug }: { slug: string }) {
  return (
    <div className={cn(shell, "mx-auto max-w-3xl leading-relaxed lg:max-w-4xl")}>
      {/* Hero */}
      <div className="mb-5 rounded-xl bg-gradient-to-br from-[#1b5e20] to-[#2e7d32] px-5 py-8 text-center text-white shadow-[0_4px_20px_rgba(46,125,50,0.35)] sm:py-10">
        <h1 className="text-balance text-xl font-bold leading-snug sm:text-2xl lg:text-3xl">
          Tenth Project Vibe Coding 課程+社群限時 Lifetime Plan
        </h1>
        <p className="mt-3 text-sm opacity-95 sm:text-base">項目導向學習 × AI 技術，從零打造可盈利海外工具站</p>
      </div>

      {/* Lifetime badge */}
      <div className="mb-6 rounded-[10px] border-2 border-[#ffc107] bg-gradient-to-br from-[#ffd700] to-[#ffed4e] px-5 py-4 text-center text-sm font-bold text-[#001a0d] shadow-[0_4px_15px_rgba(255,215,0,0.4)] sm:text-base">
        🔥 限時優惠：Lifetime Price 終身價格
        <br />
        <span className="mt-1 block font-semibold">只需付一次，永久享有所有未來更新及新增內容</span>
      </div>

      {/* Course overview */}
      <div className={section}>
        <h2 className={sectionTitle}>課程概述</h2>
        <div className={subCard}>
          <h3 className="mb-2 text-base font-semibold text-[#81c784]">🎯 核心理念</h3>
          <p className="text-sm text-[#e8f5e9] sm:text-[0.95rem]">
            結合項目導向學習（PBL）與 AI 技術，21 天內從零開始打造可盈利的海外工具站副業。Tenth Project「
            <span className="font-semibold text-[#81c784]">幫助學生在 21 天實戰中複製一個海外月入 6 位數美金的工具站</span>
            」只需用 Cursor、Vercel、GPT API 等工具，無需寫 code。
          </p>
        </div>

        <h3 className="mb-3 mt-6 text-base font-semibold text-[#81c784]">📅 課程時間表</h3>
        <ScheduleTable
          headers={["課程類型", "日期", "時間", "導師"]}
          rows={[["📚 10 小時線上 Vibe Coding 必修課程", "即時可用", "隨時", "朱Sir"]]}
        />

        <h3 className="mb-3 mt-8 text-base font-semibold text-[#81c784]">🎁 額外實時教學課（實戰 Workshop）</h3>
        <ScheduleTable
          headers={["日期", "時間（香港時間）", "主題", "導師"]}
          rows={[
            ["4 小時回看", "隨時在 Skool 觀看回放", "如何用 Coze 知識庫建立你的 SaaS 產品", "朱Sir"],
            ["2 小時回看", "隨時在 Skool 觀看回放", "OpenClaw 龍蝦 Agent 教學", "朱Sir"],
          ]}
        />

        <h3 className="mb-3 mt-8 text-base font-semibold text-[#81c784]">💬 額外問答交流會</h3>
        <ScheduleTable
          headers={["日期", "時間（香港時間）", "導師"]}
          rows={[
            ["隨時", "Skool 社群隨時發問", "朱Sir + Chris"],
            ["2026 年 5 月（日期待定）", "晚上 8:00 - 9:00（Zoom 直播）", "朱Sir + Chris"],
          ]}
        />

        <div className={subCard}>
          <h4 className="mb-3 text-base font-semibold text-[#81c784]">🌟 會員專屬福利（Lifetime Access）</h4>
          <ul className="space-y-2 text-sm text-[#e8f5e9] sm:text-[0.95rem]">
            <li>
              ✅ <strong>每月額外 1 場 Live Class</strong> — 完成第 6 課後，持續學習最新 AI 工具與實戰技巧
            </li>
            <li>
              ✅ <strong>每課後 Q&amp;A 支援</strong> — 每月開放 Live 問答時間，確保你完全掌握
            </li>
            <li>
              ✅ <strong>終身更新權限</strong> — 一次付費，永久享有所有未來課程更新及新增內容
            </li>
            <li>
              ✅ <strong>獨家社群資源</strong> — Skool 社群持續分享最新案例、工具推薦、市場趨勢
            </li>
          </ul>
        </div>

        <div className={infoBox}>
          💡 <strong>即時支援：</strong>
          <br />
          可在 Skool 獨家社群或 WhatsApp 群發問，導師團隊會及時回覆
        </div>
        <div className={infoBox}>
          ⏰ <strong>早鳥優惠截止：2026 年 4 月 25 日午夜</strong>
          <br />
          👥 <strong>名額限制：</strong>嚴格控制在 5 人內確保教學質量
        </div>
      </div>

      {/* Learning outcomes */}
      <div className={section}>
        <h2 className={sectionTitle}>學習成果保證</h2>
        <ul className="space-y-3 pl-0 text-sm sm:text-[0.95rem]">
          {[
            {
              k: "out-1",
              line: (
                <>
                  <strong>1 個完整工具復刻：</strong>
                  從需求挖掘開始，完整復刻月賺 6 位數美金的 Stealthwriter，包括支付系統，即做完即可開始收款！無需 IT 背景
                </>
              ),
            },
            {
              k: "out-2",
              line: (
                <>
                  <strong>真實海外盈利產品：</strong>跟著導師實作完成
                </>
              ),
            },
            {
              k: "out-3",
              line: (
                <>
                  <strong>完整的商業變現流程：</strong>免費到付費轉化系統
                </>
              ),
            },
            {
              k: "out-4",
              line: (
                <>
                  <strong>可重複的開發框架：</strong>為日後獨立開發工具站奠定基礎
                </>
              ),
            },
          ].map(({ k, line }) => (
            <li key={k} className="relative pl-7 text-[#e8f5e9] before:absolute before:left-0 before:text-[1.1rem] before:content-['✅']">
              {line}
            </li>
          ))}
        </ul>
      </div>

      {/* What you own */}
      <div className={section}>
        <h2 className={sectionTitle}>🎁 成品：您將獲得什麼？</h2>
        <div className={subCard}>
          <h4 className="mb-2 font-semibold text-[#81c784]">1. 一個真實運營中的網站</h4>
          <ul className="space-y-2 text-sm text-[#e8f5e9]">
            <li>
              ✅ <strong>可以收款</strong>（Stripe 已接好）
            </li>
            <li>
              ✅ <strong>可以展示</strong>（portfolio 展示作品）
            </li>
            <li>
              ✅ <strong>可以迭代</strong>（您擁有 code）— 可自主構建第 2、第 3 個系統
            </li>
          </ul>
          <div className={cn(infoBox, "mt-4")}>
            💰 <strong>價值對比：</strong>
            <br />• 市場上租用系統年費：5 位數
            <br />• 購買或定製系統：6 位數以上
            <br />• <span className="font-semibold text-[#81c784]">21 天後擁有完整可收款的網站？</span>
          </div>
        </div>
        <div className={subCard}>
          <h4 className="mb-2 font-semibold text-[#81c784]">2. 21 天後擁有一套可複製的方法論</h4>
          <ul className="space-y-2 text-sm text-[#e8f5e9]">
            <li>🔍 需求發現框架</li>
            <li>💻 AI 開發 SOP</li>
            <li>💰 收款部署方法</li>
            <li>
              🚀 用同一套方法做第 2、第 3 個產品：
              <span className="font-semibold text-[#81c784]">需求 → 開發 → 上線 → 變現</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Course design & instructor intro */}
      <div className={section}>
        <h2 className={sectionTitle}>📚 課程內容與導師背景</h2>
        <div className={subCard}>
          <h4 className="mb-2 font-semibold text-[#81c784]">🎯 課程如何設計</h4>
          <p className="text-sm text-[#e8f5e9] sm:text-[0.95rem]">
            基於<span className="font-semibold text-[#81c784]">項目導向學習（PBL）</span>
            優勢設計，我們將複雜的 AI 產品開發過程拆解成 4 個清晰的里程碑。每一週都有實戰項目，確保您不只是學習理論，而是真正能夠
            <span className="font-semibold text-[#81c784]">在 21 天內完成一個可收款的完整產品</span>。
          </p>
        </div>
        <div className={subCard}>
          <h4 className="mb-2 font-semibold text-[#81c784]">👨‍🏫 導師背景：為什麼是朱Sir</h4>
          <p className="text-sm text-[#e8f5e9] sm:text-[0.95rem]">
            <span className="font-semibold text-[#81c784]">知名學府計算機科學學士 + 阿里巴巴集團技術專家 + 10 年程序員經驗</span>
            。朱Sir 不是純講師，而是
            <span className="font-semibold text-[#81c784]">真正在企業規模系統開發中實踐過的工程師</span>
            。他將自己在大型互聯網平台的架構設計經驗，轉化為適合初學者的教學方法。
          </p>
        </div>
        <div className={subCard}>
          <h4 className="mb-2 font-semibold text-[#81c784]">🚀 核心教學方法</h4>
          <ul className="space-y-2 text-sm text-[#e8f5e9]">
            <li>
              • <strong>項目導向：</strong>每週一個完整項目，從零開始到能運營
            </li>
            <li>
              • <strong>實戰導向：</strong>不講廢話，只講你需要的技能
            </li>
            <li>
              • <strong>可複製：</strong>學完能立即應用到自己的項目
            </li>
            <li>
              • <strong>持續支援：</strong>導師不只在課堂，還在社群中持續解答問題
            </li>
          </ul>
        </div>
      </div>

      {/* Fit */}
      <div className={section}>
        <h2 className={sectionTitle}>這堂課適合你嗎？</h2>
        <div className={highlightCard}>
          <h4 className="mb-3 font-semibold text-[#81c784]">✅ 這堂課適合以下人群</h4>
          <ul className="space-y-2.5 text-sm text-[#e8f5e9]">
            {[
              { k: "y1", a: "想用 AI 創業但沒有技術背景", b: "我們從零教起，無需寫 code" },
              { k: "y2", a: "想開發自己的 AI 工具產品", b: "完整的產品開發流程" },
              { k: "y3", a: "想掌握年薪增加 30% 的技能", b: "懂 AI 在職場有明顯薪資優勢" },
              { k: "y4", a: "想在 21 天內看到實際成果", b: "不是空談理論，是有可收款的產品" },
              { k: "y5", a: "想加入 AI 開發者社群", b: "專業人脈與持續學習資源" },
            ].map(({ k, a, b }) => (
              <li key={k} className="flex gap-2">
                <span className="shrink-0 text-[#81c784]">✓</span>
                <span>
                  <strong>{a}</strong> — {b}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className={highlightCard}>
          <h4 className="mb-3 font-semibold text-[#81c784]">❌ 這堂課可能不適合的情況</h4>
          <ul className="space-y-2.5 text-sm text-[#e8f5e9]">
            {[
              { k: "n1", a: "只想學理論不想實作", b: "這是 100% 實戰課程" },
              { k: "n2", a: "期待一夜暴富", b: "我們教可持續的方法論" },
              { k: "n3", a: "沒有時間投入", b: "需要每週付出實際工作時間" },
              { k: "n4", a: "對 AI 一點興趣都沒有", b: "最好有基本興趣與好奇心" },
            ].map(({ k, a, b }) => (
              <li key={k} className="flex gap-2">
                <span className="shrink-0 text-red-300">✗</span>
                <span>
                  <strong>{a}</strong> — {b}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className={infoBox}>
          💡 <strong>最關鍵的問題：</strong>
          <br />
          你是否準備好在 21 天內從零到一，完成一個真正可以運營、可以收錢的 AI 產品？如果答案是「是」，那這堂課就是為你設計的。
        </div>
      </div>

      {/* Curriculum */}
      <div className={section}>
        <h2 className={sectionTitle}>📚 必修課程詳細大綱</h2>

        <div className={highlightCard}>
          <h3 className="mb-3 text-base font-semibold text-[#81c784]">第 1 課：需求挖掘 + 產品設計</h3>
          <p className="mb-2 text-sm font-medium text-[#e8f5e9]">
            <strong>核心目標：</strong>明確目標受眾痛點和商業邏輯
          </p>
          <ul className="space-y-2 text-sm text-[#e8f5e9]">
            <li>🔍 使用 AI 挖掘 + 市場驗證方法</li>
            <li>💰 設計定價模型（訂閱制／積分制／一次性付費）</li>
            <li>🎯 定義 MVP：最小可行功能</li>
          </ul>
        </div>

        <div className={highlightCard}>
          <h3 className="mb-3 text-base font-semibold text-[#81c784]">第 2 課：MVP 構建 — Humanizer 及用戶體系</h3>
          <ul className="mb-3 space-y-1.5 text-sm text-[#e8f5e9]">
            <li>• 理解從 MVP 出發構建 LLM 應用的核心思路</li>
            <li>• 掌握 LLM Wrapper 基礎封裝與 Prompt Engineering 技巧</li>
            <li>• 掌握用戶註冊／登錄系統的構建與 Supabase 集成</li>
          </ul>
          <p className="mb-2 text-sm font-medium text-[#a5d6a7]">核心內容</p>
          <div className="mb-3 rounded-md bg-black/20 p-3 text-sm">
            <p className="mb-2 font-semibold text-[#a5d6a7]">階段 1：MVP 核心功能開發（60 分鐘）</p>
            <ul className="space-y-1 text-[#e8f5e9]">
              <li>✓ 實現 LLM Wrapper + Humanizer 功能</li>
              <li>✓ Prompt Engineering 講解與實踐</li>
              <li>✓ 使用 Cursor 快速搭建 Humanizer 頁面</li>
              <li>✓ 基於 Humanizer 延展 demo 主題</li>
            </ul>
          </div>
          <div className="rounded-md bg-black/20 p-3 text-sm">
            <p className="mb-2 font-semibold text-[#a5d6a7]">階段 2：用戶體系接入（60 分鐘）</p>
            <ul className="space-y-1 text-[#e8f5e9]">
              <li>✓ 在 Supabase 中創建用戶表</li>
              <li>✓ 使用 Supabase Auth 實現註冊／登錄</li>
              <li>✓ 集成 Sign Up／Sign In 頁面</li>
            </ul>
          </div>
          <p className="mt-3 text-sm">
            <strong className="text-[#81c784]">產出：</strong>一個基於 Supabase 的用戶管理系統 + LLM Wrapper
          </p>
        </div>

        <div className={highlightCard}>
          <h3 className="mb-3 text-base font-semibold text-[#81c784]">第 3 課：產品擴展 — 構建完整 Stealth Writer</h3>
          <p className="mb-2 text-sm">
            <strong>教學目標：</strong>掌握功能模塊化設計與 prompt 驅動開發思維
          </p>
          <div className="my-3 overflow-x-auto rounded-md border border-[#81c784]/25">
            <table className="w-full min-w-[280px] border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[rgba(129,199,132,0.2)]">
                  <th className="border border-[#81c784]/30 px-2 py-2 text-left font-semibold text-[#e8f5e9]">模塊</th>
                  <th className="border border-[#81c784]/30 px-2 py-2 text-left font-semibold text-[#e8f5e9]">功能描述</th>
                </tr>
              </thead>
              <tbody className="text-[#e8f5e9]">
                {[
                  ["定價系統", "基於使用量設計計費方案"],
                  ["對話長度設定", "控制上下文長度、重置上下文"],
                  ["AI 檢測器", "判別 AI 生成或人工撰寫"],
                  ["Generator + Humanizer", "生成初稿 → 改寫 → 輸出人類風格"],
                ].map(([a, b]) => (
                  <tr key={a}>
                    <td className="border border-[#81c784]/20 px-2 py-2">{a}</td>
                    <td className="border border-[#81c784]/20 px-2 py-2">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm">
            <strong className="text-[#81c784]">產出：</strong>功能完整的 Stealth Writer MVP
          </p>
        </div>

        <div className={highlightCard}>
          <h3 className="mb-3 text-base font-semibold text-[#81c784]">第 4 課：商業化閉環 — 支付與數據觀測</h3>
          <p className="mb-2 text-sm">
            <strong>教學目標：</strong>掌握產品商業化與數據分析的基本實現方式
          </p>
          <div className="my-3 overflow-x-auto rounded-md border border-[#81c784]/25">
            <table className="w-full min-w-[280px] border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[rgba(129,199,132,0.2)]">
                  <th className="border border-[#81c784]/30 px-2 py-2 text-left font-semibold text-[#e8f5e9]">模塊</th>
                  <th className="border border-[#81c784]/30 px-2 py-2 text-left font-semibold text-[#e8f5e9]">教學重點</th>
                </tr>
              </thead>
              <tbody className="text-[#e8f5e9]">
                {[
                  ["Stripe 支付集成", "接入 Stripe Checkout／Portal 及 Webhook"],
                  ["使用計費聯動", "購買套餐 → 更新使用權限"],
                  ["GA 數據觀測", "追踪用戶行為、事件埋點"],
                ].map(([a, b]) => (
                  <tr key={a}>
                    <td className="border border-[#81c784]/20 px-2 py-2">{a}</td>
                    <td className="border border-[#81c784]/20 px-2 py-2">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm">
            <strong className="text-[#81c784]">產出：</strong>完整可用的 LLM 產品原型
          </p>
        </div>
      </div>

      {/* Team */}
      <div className={section}>
        <h2 className={sectionTitle}>👨‍🏫 教學團隊</h2>
        <div className={credBlock}>
          <h3 className="text-lg font-bold text-white">導師：朱Sir</h3>
          <h4 className="mt-5 text-sm font-semibold text-[#a5d6a7]">🎓 核心背景</h4>
          <p className="mt-2 text-sm text-white/95">
            華南理工大學計算機科學學士 + 阿里巴巴集團技術專家 + 10 年一線程序員經驗，2018 年全面轉入編程教育領域，將企業級開發經驗轉化為突破性教學方法。
          </p>
          <h4 className="mt-5 text-sm font-semibold text-[#a5d6a7]">💼 專業實力</h4>
          <ul className="mt-2 list-none space-y-2 pl-0 text-sm">
            {[
              "阿里巴巴集團技術專家（2011.9–2015.6）— 大型互聯網平台架構設計",
              "10 年職業程序員（2007.7–2017.7）— 完整技術成長路徑，從初級到資深專家",
              "7 年編程教育專家（2018.5–至今）— 課程研發與教學實踐並重",
            ].map((t) => (
              <li key={t} className="relative pl-5 before:absolute before:left-0 before:text-[#81c784] before:content-['✓']">
                {t}
              </li>
            ))}
          </ul>
          <h4 className="mt-5 text-sm font-semibold text-[#a5d6a7]">📋 權威認證</h4>
          <ul className="mt-2 list-none space-y-2 pl-0 text-sm">
            {["初中信息技術教師資格證", "CCF PTA 證書（C++）", "雙重教學資質保障"].map((t) => (
              <li key={t} className="relative pl-5 before:absolute before:left-0 before:text-[#81c784] before:content-['✓']">
                {t}
              </li>
            ))}
          </ul>
          <h4 className="mt-5 text-sm font-semibold text-[#a5d6a7]">🎯 教學特色</h4>
          <p className="mt-2 text-sm font-semibold text-white">核心理念：語言無關的編程思維</p>
          <p className="mt-1 text-sm text-white/90">
            摒棄傳統「教語法」模式，專注培養基本概念理解與邏輯結構掌握，讓學生具備可遷移的編程能力。
          </p>
          <p className="mt-3 text-sm font-semibold text-white">🚀 項目導向學習（PBL）</p>
          <ul className="mt-2 list-none space-y-2 pl-0 text-sm text-white/90">
            {[
              "真實項目驅動學習，學生在解決實際問題中掌握技能",
              "培養主動學習與獨立思考能力",
              "為合適學生提供信息學競賽（OI）進階培訓",
            ].map((t) => (
              <li key={t} className="relative pl-5 before:absolute before:left-0 before:text-[#81c784] before:content-['✓']">
                {t}
              </li>
            ))}
          </ul>
          <h4 className="mt-5 text-sm font-semibold text-[#a5d6a7]">🏆 近期成果</h4>
          <ul className="mt-2 list-none space-y-2 pl-0 text-sm">
            {[
              "微信小程序教育平台 — 外聘培訓師 + 官方課程研發，結合最新技術趨勢",
              "騰訊 mini 鵝營地導師 — 青少年編程夏令營，遊戲化教學激發學習熱情",
            ].map((t) => (
              <li key={t} className="relative pl-5 before:absolute before:left-0 before:text-[#81c784] before:content-['✓']">
                {t}
              </li>
            ))}
          </ul>
          <div className={cn(infoBox, "mt-5 border-l-[#66bb6a] bg-white/5 text-[#e8f5e9]")}>
            <strong className="text-[#a5d6a7]">✅ 教學成效：</strong>
            將阿里巴巴企業實戰經驗融入課程設計，培養學生具備獨立分析問題與設計解決方案的核心能力，多名學生在競賽與實際項目中取得優異成果。
          </div>
        </div>

        <div className={credBlock}>
          <h3 className="text-lg font-bold text-white">班長：Chris Lau</h3>
          <ul className="mt-3 list-none space-y-2 pl-0 text-sm">
            {[
              "前投資銀行副董事級專業人士",
              "Imperial College London 量化金融碩士",
              "豐富的數位創業與項目管理經驗",
              "曾與頂級企業合作：",
            ].map((t) => (
              <li key={t} className="relative pl-5 before:absolute before:left-0 before:text-[#81c784] before:content-['✓']">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Alibaba", "JP Morgan", "Goldman Sachs", "UBS", "Morgan Stanley"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#81c784]/40 bg-[rgba(129,199,132,0.2)] px-2.5 py-1 text-xs text-[#a5d6a7]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ + CTA */}
      <div className={section}>
        <h2 className={sectionTitle}>常見問題</h2>
        <div className="space-y-3 text-sm text-[#c8e6c9]">
          <p>
            <strong className="text-[#81c784]">Q：如何購買？</strong> A：完成免費 Webinar 後，我們會向合適學員發送 Stripe Checkout 連結；已獲資格者可於下方結帳。
          </p>
          <p>
            <strong className="text-[#81c784]">Q：是否錄播？</strong> A：必修課程隨時觀看；Live 與 Zoom 以當期公告為準。
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button
            asChild
            size="lg"
            className="min-h-12 w-full bg-gradient-to-r from-[#ffd700] to-[#ffed4e] font-semibold text-[#001a0d] shadow-md hover:from-[#ffed4e] hover:to-[#fff59d] sm:w-auto"
          >
            <Link href={`/courses/${slug}/checkout`}>前往結帳（需已登入）</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="min-h-12 w-full border-[#81c784]/50 bg-transparent text-[#c8e6c9] hover:bg-[#81c784]/10 hover:text-white sm:w-auto"
          >
            <Link href="/activities">先報名免費分享會</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
