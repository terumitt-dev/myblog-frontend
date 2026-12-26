// app/src/pages/Portfolio.tsx
//
// ポートフォリオのページ。内容は固定で、API は呼ばない。
// 本文を変えるときは、下のデータ (STATS / CASES / FEATURED / WORKS / AI_PRACTICES / CAREER / SKILLS) を直す。
// 配色はアイコンに合わせた紫と緑。ライトとダークの切り替えに対応する (色は下の「見た目の部品」の定数にまとめている)。
import { useEffect, type ReactNode } from "react";
import Layout from "@/components/layouts/Layout";
import Container from "@/components/layouts/Container";
import { cn } from "@/components/utils/cn";

const SITE_TITLE = "My Blog (go-lilaregard)";
const X_URL = "https://x.com/terumitt_7101";
const GITHUB_URL = "https://github.com/terumitt-dev";

type LinkItem = { label: string; href: string };

const STRENGTHS = ["現場のヒアリング", "画面からインフラまで", "AI と開発", "本番の運用"];

const STATS: { value: string; label: string }[] = [
  { value: "4年", label: "畜産農家の経営支援（自治体）" },
  { value: "約3.5年", label: "ホスティングのテクニカルサポート" },
  { value: "2つ", label: "本番で動かしているサービス" },
  { value: "2つのAI", label: "PR をレビュー（Claude と Codex）" },
];

type Case = {
  tag: string;
  title: string;
  problem: string;
  action: string;
  result: string;
  link?: LinkItem;
};

// 現場の困りごとを形にした例
const CASES: Case[] = [
  {
    tag: "仕事 / Excel VBA",
    title: "会員制の動画サービスの、更新案内を自動化",
    problem: "サービスが 2 年目に入って更新案内が必要に。でも立ち上げのときに案内の仕組みがなく、手作業で送っていた。",
    action: "相談を受けて、Excel VBA で更新案内を作る仕組みを作った。",
    result: "作業の時間が減って、送り忘れや間違いも減った。",
  },
  {
    tag: "個人開発 / TypeScript、GAS",
    title: "kanji-note（幹事ノート）",
    problem: "自分が幹事をしたとき、日程調整と集金に手間取った。",
    action: "候補日の投票、アレルギーや食べたいものの聞き取り、お知らせ文づくり、傾斜つきの割り勘と集金チェックができる Web アプリを作った。参加する人はログインいらず。",
    result: "公開して使えるようにしている。回答は幹事自身の Google スプレッドシートに入る。",
    link: { label: "kanji.go-lilaregard.com", href: "https://kanji.go-lilaregard.com/" },
  },
  {
    tag: "前職 / 自治体の農業技術職員",
    title: "畜産農家の経営改善の支援",
    problem: "農家さんごとに、経営の悩みも、使っている道具もバラバラ。",
    action: "農家さんのところに通って経営を診断し、農業機械の導入を手伝った。",
    result: "「話を聞いて、道具を入れて、使えるようにする」という、今のやり方の原点になった。",
  },
];

// いちばん見てほしい作品
const FEATURED = {
  title: "myblog（このブログ）",
  status: "released" as Status,
  statusNote: "本番で運用しています",
  url: "https://go-lilaregard.com",
  summary: "アプリもインフラも CI/CD も監視も、全部自分で作って、本番で運用しています。",
  tech: ["Rails", "React", "TypeScript", "Go", "AWS", "Kubernetes", "Terraform", "Cloudflare Tunnel", "Drone CI", "Prometheus"],
  decisions: [
    { title: "踏み台をやめた", body: "接続を AWS Systems Manager にまとめて、入口を減らした。お金も浮いた。" },
    { title: "安さより手間の少なさ", body: "安いのは NAT インスタンス。でも AWS のおすすめで手間も少ない NAT Gateway を残した。" },
    { title: "本番の前に予行", body: "PostgreSQL の更新を手元で試して、本番で失敗する箇所を先に直した。ついでにディスクも暗号化。" },
    { title: "サポートが終わる前に入口を移した", body: "使っていた入口（Ingress NGINX）が公式にサポート終了。Traefik に移した。本番と同じ設定を手元で試して、戻せる形で並行稼働させてから切り替えた。" },
  ],
  links: [
    { label: "backend", href: "https://github.com/terumitt-dev/myblog-backend" },
    { label: "frontend", href: "https://github.com/terumitt-dev/myblog-frontend" },
    { label: "dispatch", href: "https://github.com/terumitt-dev/myblog-dispatch" },
  ] as LinkItem[],
};

// 状態: released = 公開中 (誰でも使える) / building = 開発中 (手元で動く。公開前) / early = 開発の初期 (雛形や設計の段階)
type Status = "released" | "building" | "early";

const STATUS_LABEL: Record<Status, string> = {
  released: "公開中",
  building: "開発中",
  early: "開発の初期",
};

const STATUS_HINT: Record<Status, string> = {
  released: "誰でも使える",
  building: "手元で動く。公開はまだ",
  early: "設計と雛形の段階",
};

type Work = {
  title: string;
  status: Status;
  statusNote: string;
  summary: string;
  techLabel?: string;
  tech: string[];
  links: LinkItem[];
};

// myblog の次に並べる作品 (myblog は FEATURED で大きく見せる)
const WORKS: Work[] = [
  {
    title: "kanji-note（幹事ノート）",
    status: "released",
    statusNote: "誰でも使えます。ログイン不要",
    summary: "飲み会の幹事向けの Web アプリ。日程調整の投票、アレルギーや食べたいものの聞き取り、お知らせ文づくり、傾斜つきの割り勘と集金チェックまで。回答は幹事自身の Google スプレッドシートに入ります。",
    tech: ["TypeScript", "Google Apps Script", "静的サイト"],
    links: [
      { label: "kanji.go-lilaregard.com", href: "https://kanji.go-lilaregard.com/" },
      { label: "リポジトリ", href: "https://github.com/terumitt-dev/kanji-note" },
    ],
  },
  {
    title: "bokke-soul",
    status: "building",
    statusNote: "手元で歩き回れます。公開・配布はこれから",
    summary: "建設や測量の現場で使う点群データで作る、ソウルライク風の探索ゲーム。篝火で休む、剣と回避で戦う、夜に湧く敵、点群から立てた木、地域をまたいで歩ける世界、までは動いています。",
    tech: ["Godot", "GDScript", "Python", "点群"],
    links: [{ label: "リポジトリ", href: "https://github.com/terumitt-dev/bokke-soul" }],
  },
  {
    title: "ScissAIhands",
    status: "building",
    statusNote: "手元の Mac で使える機能があります。未確認の部分は README に書いています",
    summary: "Final Cut Pro の編集を、Claude Code や Codex から MCP 経由で手伝わせるツール。素材の音と動きから見せ場の候補を拾い、マーカーやスローを入れた下書きの FCPXML を作ります。過去の編集のくせを当てはめることもできます。仕上げは人が FCP で行い、処理は手元の Mac で完結します。画面アプリも作っているところです。",
    tech: ["Python", "MCP", "ffmpeg", "FCPXML"],
    links: [{ label: "リポジトリ", href: "https://github.com/terumitt-dev/scissaihands" }],
  },
  {
    title: "ミツアミ",
    status: "early",
    statusNote: "動くのはヘルスチェックだけ。多数決と AI の推論はこれから",
    summary: "「理性」「感情」「本能」の 3 つの AI が賛成・反対を出して、多数決で答えを返す仕組みを作ろうとしています。ユニットごとに、言語も推論の仕組みも変える設計です。",
    techLabel: "予定の構成",
    tech: ["Rails", "React", "Python", "Go", "Rust"],
    links: [{ label: "司令塔のリポジトリ", href: "https://github.com/terumitt-dev/mitsuami-backend" }],
  },
];

const AI_PRACTICES: { icon: string; label: string; body: string }[] = [
  { icon: "🧭", label: "一緒に作る", body: "設計、実装、調査は Claude Code と一緒に。本番の手順も、まず手元で試してから流す。" },
  { icon: "🔍", label: "2 つの AI でレビュー", body: "PR を出すと Claude と Codex がレビュー。両方 OK のときだけ自動で承認、マージは自分。" },
  { icon: "🧠", label: "AI を組み込む", body: "クラウド型の AI（Claude Code など）を道具として使っています。ScissAIhands は、Claude Code や Codex から使えるツール（MCP）として作っています。ミツアミは、手元で動く AI とクラウドの AI を組み合わせる形を目指していて、今は設計の段階です。" },
  { icon: "🔐", label: "決めるのは自分", body: "パスワードや鍵は AI に渡さない。本番に響く操作は、中身を自分で見てから実行する。" },
];

const CAREER: { period: string; body: string; current?: boolean }[] = [
  { period: "2014〜2016", body: "農業の学校で酪農を学ぶ" },
  { period: "2016〜2020", body: "自治体の農業技術職員。畜産農家の経営診断、農業機械の導入の支援" },
  { period: "2020", body: "IT 企業でプログラマー。社内ツールの改修" },
  { period: "2020〜2021", body: "スクールで Web 制作と Java を学ぶ" },
  { period: "2020〜2022", body: "家具販売の会社でバックスタッフ（エンジニアへの転職活動と並行して）" },
  { period: "2022〜2026", body: "ホスティング会社でテクニカルサポートとサービスの改修。インフラ、サポートのチームと連携" },
  { period: "2026〜", body: "地域の企業で DX サポート。IT 機器の導入と設定、使い方の説明、業務の自動化", current: true },
];

const SKILLS: { area: string; items: string[] }[] = [
  { area: "言語", items: ["Ruby", "TypeScript", "Go", "Python", "GDScript"] },
  { area: "フレームワーク", items: ["Ruby on Rails", "React", "Godot"] },
  { area: "インフラ", items: ["AWS", "Kubernetes", "Terraform", "Cloudflare", "Docker", "PostgreSQL"] },
  { area: "CI/CD・監視", items: ["Drone CI", "GitHub Actions", "Prometheus", "Grafana"] },
  { area: "AI", items: ["Claude Code", "Codex", "MCP"] },
  { area: "業務の自動化", items: ["Excel VBA", "Google Apps Script"] },
];

// 見た目の部品
// ライト: はっきりした紫 → 緑の背景に、白い文字と白いカード
// ダーク: 深い紫 → 緑の背景に、ネオンの紫と緑
// 「背景の上」(on*) と「カードの中」(in*) で文字の色を分けている

// 背景の上
const onHeading = "text-white";
const onBody = "text-white/90 dark:text-gray-300";
const onAccent = "text-[#c8ffd9] dark:text-[#5dff8f]";
const onChip =
  "border-white/50 bg-white/15 text-white dark:border-[#e9a8ff]/30 dark:bg-[#e879f9]/10 dark:text-[#f3c6ff]";
const onPrimaryButton =
  "bg-white text-purple-700 hover:bg-purple-50 shadow-[0_4px_20px_rgba(0,0,0,0.15)] dark:bg-[#e879f9] dark:text-black dark:hover:bg-[#f0a5fb] dark:shadow-[0_0_24px_rgba(232,121,249,0.5)]";
const onSecondaryButton =
  "border border-white/80 text-white hover:bg-white/10 dark:border-[#5dff8f]/60 dark:text-[#5dff8f] dark:hover:bg-[#5dff8f]/10";

// カードの中
const panel =
  "rounded-2xl border border-white/60 bg-white/95 shadow-lg dark:border-white/10 dark:bg-black/25 dark:shadow-none dark:backdrop-blur-sm";
const inHeading = "text-gray-900 dark:text-white";
const inBody = "text-gray-700 dark:text-gray-300";
const inPurple = "text-purple-700 dark:text-[#e9a8ff]";
const inGreen = "text-green-700 dark:text-[#5dff8f]";
const inChip =
  "border-purple-200 bg-purple-50 text-purple-800 dark:border-[#e9a8ff]/30 dark:bg-[#e879f9]/10 dark:text-[#f3c6ff]";
const inPrimaryButton =
  "bg-purple-600 text-white hover:bg-purple-500 dark:bg-[#e879f9] dark:text-black dark:hover:bg-[#f0a5fb] dark:shadow-[0_0_24px_rgba(232,121,249,0.5)]";
const inSecondaryButton =
  "border border-green-600/70 text-green-700 hover:bg-green-600/10 dark:border-[#5dff8f]/60 dark:text-[#5dff8f] dark:hover:bg-[#5dff8f]/10";
const inLink =
  "text-green-700 decoration-green-700/40 hover:decoration-green-700 dark:text-[#5dff8f] dark:decoration-[#5dff8f]/40 dark:hover:decoration-[#5dff8f] underline underline-offset-4";

const button = "inline-flex items-center rounded-full font-bold transition-colors";

const ExternalLink = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
  </a>
);

const Chip = ({ children, tone = "in" }: { children: ReactNode; tone?: "on" | "in" }) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
      tone === "on" ? onChip : inChip,
    )}
  >
    {children}
  </span>
);

const STATUS_STYLE: Record<Status, string> = {
  released:
    "border-green-300 bg-green-100 text-green-800 dark:border-[#5dff8f]/40 dark:bg-[#5dff8f]/15 dark:text-[#5dff8f]",
  building:
    "border-purple-300 bg-purple-100 text-purple-800 dark:border-[#e9a8ff]/40 dark:bg-[#e879f9]/15 dark:text-[#f3c6ff]",
  early:
    "border-amber-300 bg-amber-100 text-amber-800 dark:border-amber-300/40 dark:bg-amber-300/15 dark:text-amber-200",
};

const StatusBadge = ({ status }: { status: Status }) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold",
      STATUS_STYLE[status],
    )}
  >
    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
    {STATUS_LABEL[status]}
  </span>
);

const Section = ({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) => (
  <section aria-labelledby={id} className="space-y-6">
    <div>
      <p className={cn("text-xs font-semibold tracking-[0.2em] uppercase", onAccent)}>{eyebrow}</p>
      <h2 id={id} className={cn("mt-1 text-2xl sm:text-3xl font-bold", onHeading)}>
        {title}
      </h2>
    </div>
    {children}
  </section>
);

const Portfolio = () => {
  useEffect(() => {
    const previous = document.title;
    document.title = `ポートフォリオ | ${SITE_TITLE}`;
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <Layout variant="neon">
      <Container size="main" padding="section" className="space-y-20 pb-20">
        {/* ヒーロー */}
        <header className="flex flex-col items-center text-center gap-6 pt-6 sm:flex-row sm:items-center sm:text-left sm:gap-10">
          <picture className="shrink-0">
            <source srcSet="/images/terumitt-icon-512.webp" type="image/webp" />
            <img
              src="/images/terumitt-icon-512.png"
              alt="てるみっとのアイコン（ネオンのゴリラ）"
              width={176}
              height={176}
              className="h-36 w-36 sm:h-44 sm:w-44 rounded-full ring-4 ring-white/70 shadow-[0_8px_40px_rgba(0,0,0,0.25)] dark:ring-2 dark:ring-[#5dff8f]/70 dark:shadow-[0_0_40px_rgba(232,121,249,0.55),0_0_80px_rgba(93,255,143,0.25)]"
            />
          </picture>
          <div className="space-y-4">
            <p className="text-sm text-white/80 dark:text-gray-400">
              ポートフォリオ ／ <span className={onAccent}>@terumitt_7101</span>
            </p>
            <h1 className={cn("text-4xl sm:text-5xl font-extrabold tracking-tight", onHeading)}>てるみっと</h1>
            <p className="text-xl sm:text-2xl font-bold leading-snug bg-linear-to-r from-[#ffe1fb] to-[#c8ffd9] dark:from-[#e879f9] dark:to-[#5dff8f] bg-clip-text text-transparent">
              現場の困りごとを、AI と一緒に形にするエンジニア
            </p>
            <p className={cn("leading-relaxed max-w-2xl", onBody)}>
              農業の現場の支援からエンジニアへ。サポートや DX の仕事で、話を聞いて、技術で解決してきました。個人では、画面からインフラまで AI と一緒に作って、そのまま運用しています。
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              {STRENGTHS.map((s) => (
                <Chip key={s} tone="on">
                  {s}
                </Chip>
              ))}
            </div>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 pt-2">
              <ExternalLink href={X_URL} className={cn(button, onPrimaryButton, "px-5 py-2.5 text-sm")}>
                X で話しかける
              </ExternalLink>
              <a href="#works" className={cn(button, onSecondaryButton, "px-5 py-2.5 text-sm")}>
                作ったものを見る
              </a>
            </div>
          </div>
        </header>

        {/* 数字の帯 */}
        <section aria-label="経験の数字" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {STATS.map((s) => (
            <div key={s.label} className={cn(panel, "p-5 text-center")}>
              <p className={cn("text-3xl font-extrabold", inPurple)}>{s.value}</p>
              <p className={cn("mt-1 text-xs sm:text-sm", inBody)}>{s.label}</p>
            </div>
          ))}
        </section>

        <Section id="portfolio-cases" eyebrow="Field work" title="現場の困りごとを形にした例">
          <div className="grid gap-4 md:grid-cols-3">
            {CASES.map((c) => (
              <article
                key={c.title}
                className={cn(panel, "p-6 flex flex-col gap-4 hover:border-purple-300 dark:hover:border-[#e9a8ff]/40 transition-colors")}
              >
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{c.tag}</p>
                  <h3 className={cn("mt-1 text-lg font-bold leading-snug", inHeading)}>{c.title}</h3>
                </div>
                <dl className="space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className={cn("font-semibold", inPurple)}>困りごと</dt>
                    <dd className={inBody}>{c.problem}</dd>
                  </div>
                  <div>
                    <dt className={cn("font-semibold", inPurple)}>やったこと</dt>
                    <dd className={inBody}>{c.action}</dd>
                  </div>
                  <div>
                    <dt className={cn("font-semibold", inGreen)}>どうなった</dt>
                    <dd className="text-gray-900 dark:text-gray-100">{c.result}</dd>
                  </div>
                </dl>
                {c.link && (
                  <p className="mt-auto text-sm">
                    <ExternalLink href={c.link.href} className={inLink}>
                      {c.link.label}
                    </ExternalLink>
                  </p>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="portfolio-works" eyebrow="Works" title="作っているもの">
          <ul aria-label="状態の見かた" className={cn("flex flex-wrap gap-x-6 gap-y-2 text-sm", onBody)}>
            {(Object.keys(STATUS_LABEL) as Status[]).map((st) => (
              <li key={st} className="flex items-center gap-2">
                <StatusBadge status={st} />
                <span>{STATUS_HINT[st]}</span>
              </li>
            ))}
          </ul>

          <div id="works" className="space-y-4 scroll-mt-8">
            <article className={cn(panel, "p-6 sm:p-8 dark:border-[#5dff8f]/30")}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className={cn("text-2xl font-bold", inHeading)}>{FEATURED.title}</h3>
                  <StatusBadge status={FEATURED.status} />
                </div>
                <ExternalLink href={FEATURED.url} className={cn(inLink, "text-sm")}>
                  go-lilaregard.com
                </ExternalLink>
              </div>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{FEATURED.statusNote}</p>
              <p className={cn("mt-3", inBody)}>{FEATURED.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {FEATURED.tech.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
              <p className={cn("mt-6 text-sm font-semibold", inGreen)}>運用で悩んで決めたこと</p>
              <ol className="mt-3 grid gap-3 md:grid-cols-2">
                {FEATURED.decisions.map((d, i) => (
                  <li
                    key={d.title}
                    className="rounded-xl border border-purple-100 bg-purple-50/70 p-4 dark:border-white/10 dark:bg-black/30"
                  >
                    <p className={cn("text-sm font-bold", inPurple)}>
                      <span className="mr-2">{String(i + 1).padStart(2, "0")}</span>
                      {d.title}
                    </p>
                    <p className={cn("mt-1 text-sm leading-relaxed", inBody)}>{d.body}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-sm space-x-4">
                {FEATURED.links.map((l) => (
                  <ExternalLink key={l.href} href={l.href} className={inLink}>
                    {l.label}
                  </ExternalLink>
                ))}
              </p>
            </article>

            <div className="grid gap-4 md:grid-cols-2">
              {WORKS.map((w) => (
                <article
                  key={w.title}
                  className={cn(panel, "p-6 flex flex-col gap-3 hover:border-green-300 dark:hover:border-[#5dff8f]/40 transition-colors")}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className={cn("text-xl font-bold", inHeading)}>{w.title}</h3>
                    <StatusBadge status={w.status} />
                  </div>
                  <p className="-mt-1 text-xs text-gray-500 dark:text-gray-400">{w.statusNote}</p>
                  <p className={cn("text-sm leading-relaxed", inBody)}>{w.summary}</p>
                  <div>
                    {w.techLabel && <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">{w.techLabel}</p>}
                    <div className="flex flex-wrap gap-2">
                      {w.tech.map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                  </div>
                  <p className="mt-auto text-sm space-x-4">
                    {w.links.map((l) => (
                      <ExternalLink key={l.href} href={l.href} className={inLink}>
                        {l.label}
                      </ExternalLink>
                    ))}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section id="portfolio-ai" eyebrow="With AI" title="AI との開発">
          <p className={cn("leading-relaxed", onBody)}>
            調べる・書く・確かめるは AI と一緒に。
            <span className={cn("font-semibold", onHeading)}>何を作るか、本番をどう変えるかは、自分で決めます。</span>
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {AI_PRACTICES.map((a) => (
              <div key={a.label} className={cn(panel, "p-5 flex gap-4")}>
                <span aria-hidden="true" className="text-2xl">
                  {a.icon}
                </span>
                <div>
                  <p className={cn("font-bold", inHeading)}>{a.label}</p>
                  <p className={cn("mt-1 text-sm leading-relaxed", inBody)}>{a.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="portfolio-career" eyebrow="Career" title="経歴">
          <div className={cn(panel, "p-6 sm:p-8")}>
            <ol className="relative border-l border-purple-200 dark:border-[#e9a8ff]/30 ml-2 space-y-6">
              {CAREER.map((c) => (
                <li key={c.period + c.body} className="pl-6 relative">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[7px] top-1.5 h-3 w-3 rounded-full",
                      c.current
                        ? "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)] dark:bg-[#5dff8f] dark:shadow-[0_0_12px_rgba(93,255,143,0.9)]"
                        : "bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)] dark:bg-[#e879f9] dark:shadow-[0_0_10px_rgba(232,121,249,0.7)]",
                    )}
                  />
                  <p className={cn("text-sm font-bold", c.current ? inGreen : inPurple)}>
                    {c.period}
                    {c.current && <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">いま</span>}
                  </p>
                  <p className="text-gray-800 dark:text-gray-200">{c.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section id="portfolio-skills" eyebrow="Skills" title="スキル">
          <div className="grid gap-4 sm:grid-cols-2">
            {SKILLS.map((s) => (
              <div key={s.area} className={cn(panel, "p-5")}>
                <p className={cn("text-sm font-bold", inHeading)}>{s.area}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <Chip key={i}>{i}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="portfolio-contact" eyebrow="Contact" title="連絡">
          <div className={cn(panel, "p-8 text-center dark:border-[#e9a8ff]/30")}>
            <p className="text-lg text-gray-900 dark:text-gray-100">気になったら、X の DM で気軽にどうぞ。</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <ExternalLink href={X_URL} className={cn(button, inPrimaryButton, "px-6 py-3 text-sm")}>
                X（@terumitt_7101）
              </ExternalLink>
              <ExternalLink href={GITHUB_URL} className={cn(button, inSecondaryButton, "px-6 py-3 text-sm")}>
                GitHub（terumitt-dev）
              </ExternalLink>
            </div>
          </div>
        </Section>
      </Container>
    </Layout>
  );
};

export default Portfolio;
