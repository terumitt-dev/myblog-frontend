// app/src/components/organisms/Header.tsx
import { Link } from "react-router-dom";
import ThemeToggle from "@/components/molecules/ThemeToggle";

// どのページも色のついた背景の上に出るので、白い文字にする
const navLinkClass =
  "text-sm font-medium text-white/90 hover:text-white underline-offset-4 hover:underline";

const Header = () => {
  return (
    <header
      className="flex justify-between items-center px-4 py-2"
      aria-label="サイトヘッダー"
    >
      <nav aria-label="サイト内のページ" className="flex gap-4">
        <Link to="/" className={navLinkClass}>
          ブログ
        </Link>
        <Link to="/portfolio" className={navLinkClass}>
          ポートフォリオ
        </Link>
      </nav>
      <ThemeToggle />
    </header>
  );
};

export default Header;
