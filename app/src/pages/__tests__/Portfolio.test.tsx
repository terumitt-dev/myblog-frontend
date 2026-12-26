// app/src/pages/__tests__/Portfolio.test.tsx
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Router from "@/router/Router";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";

const renderAt = (path: string) =>
  render(
    <ThemeProvider>
      <AuthProvider>
        <MemoryRouter initialEntries={[path]}>
          <Router />
        </MemoryRouter>
      </AuthProvider>
    </ThemeProvider>,
  );

describe("Portfolio page", () => {
  afterEach(() => cleanup());

  it("/portfolio で、見出しと各セクションを表示する", () => {
    renderAt("/portfolio");
    expect(screen.getByRole("heading", { level: 1, name: "てるみっと" })).toBeInTheDocument();
    for (const name of ["現場の困りごとを形にした例", "作っているもの", "AI との開発", "経歴", "スキル", "連絡"]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    }
  });

  it("作品の状態 (公開中 / 開発中 / 開発の初期) をバッジで示す", () => {
    renderAt("/portfolio");
    const works = screen.getByRole("heading", { level: 2, name: "作っているもの" }).closest("section")!;
    // 公開中は myblog と kanji-note、開発中は bokke-soul と ScissAIhands、開発の初期はミツアミ
    expect(within(works).getAllByText("公開中").length).toBeGreaterThanOrEqual(2);
    expect(within(works).getAllByText("開発中").length).toBeGreaterThanOrEqual(2);
    expect(within(works).getAllByText("開発の初期").length).toBeGreaterThanOrEqual(1);
    // ミツアミは、動いているとは読めないようにする
    expect(within(works).getByText(/動くのはヘルスチェックだけ/)).toBeInTheDocument();
  });

  it("myblog の「運用で悩んで決めたこと」を 4 つ並べる (入口の移行を含む)", () => {
    renderAt("/portfolio");
    const works = screen.getByRole("heading", { level: 2, name: "作っているもの" }).closest("section")!;
    const list = within(works).getByText("運用で悩んで決めたこと").nextElementSibling as HTMLElement;
    expect(within(list).getAllByRole("listitem")).toHaveLength(4);
    expect(within(list).getByText("サポートが終わる前に入口を移した")).toBeInTheDocument();
    expect(within(list).getByText(/Traefik に移した/)).toBeInTheDocument();
  });

  it("外部リンクは新しいタブで開き、opener を渡さない", () => {
    renderAt("/portfolio");
    const x = screen.getByRole("link", { name: "X（@terumitt_7101）" });
    expect(x).toHaveAttribute("href", "https://x.com/terumitt_7101");
    expect(x).toHaveAttribute("target", "_blank");
    expect(x).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("ページのタイトルを変える", () => {
    renderAt("/portfolio");
    expect(document.title).toBe("ポートフォリオ | My Blog (go-lilaregard)");
  });

  it("ヘッダーから、ポートフォリオへのリンクがある", () => {
    renderAt("/portfolio");
    const nav = screen.getByRole("navigation", { name: "サイト内のページ" });
    expect(within(nav).getByRole("link", { name: "ポートフォリオ" })).toHaveAttribute("href", "/portfolio");
    expect(within(nav).getByRole("link", { name: "ブログ" })).toHaveAttribute("href", "/");
  });
});
