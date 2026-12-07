// app/src/components/layouts/Layout.tsx
import type { ReactNode } from "react";
import Header from "@/components/organisms/Header";
import Container from "@/components/layouts/Container";

type Props = {
  children: ReactNode;
  // neon: ポートフォリオ用の、紫と緑の背景 (アイコンのネオンに合わせる)
  variant?: "default" | "neon";
};

const BACKGROUNDS = {
  default:
    "bg-linear-to-b from-[#4161EC] to-[#BC7AF2] dark:from-[#1d2a7a] dark:to-[#6b3aa8] text-gray-800 dark:text-gray-100",
  // 紫と緑。ライトとダークの切り替えに対応する
  neon:
    "bg-fixed bg-linear-to-br from-[#7b3fe0] via-[#5b5fd6] to-[#1f9e6e] text-gray-800 dark:from-[#3a1466] dark:via-[#2e2f5c] dark:to-[#0f4a31] dark:text-gray-100",
} as const;

const Layout = ({ children, variant = "default" }: Props) => {
  return (
    <div className={`min-h-screen ${BACKGROUNDS[variant]}`}>
      <Header />

      <Container id="main-content" className="py-8" role="main">
        {children}
      </Container>
    </div>
  );
};

export default Layout;
