import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { MobileNav } from "./MobileNav";
import { FloatingSakura } from "../components/SakuraPetal";
import { useUserStore } from "../store/useUserStore";

export function AppLayout() {
  const theme = useUserStore((s) => s.theme);
  const isDark = theme === "dark";

  return (
    <div className={`${theme} ${isDark ? "bg-bg-primary text-text-primary" : "bg-bg-primary-light text-text-primary-light"}`}>
      {isDark && <FloatingSakura count={5} />}

      <div className="bg-gradient-orb w-125 h-125 -top-50 -left-25 bg-accent/20" />
      <div className="bg-gradient-orb w-100 h-100 top-[40%] -right-37.5 bg-blue-500/10" />
      <div className="bg-gradient-orb w-75 h-75 bottom-[10%] left-[30%] bg-purple-500/10" />

      <div className="relative z-10 flex min-h-screen">
        <Sidebar />
        <main className="flex-1 pb-20 md:pb-0">
          <div className="max-w-5xl mx-auto px-4 py-4 md:px-8 md:py-6">
            <Outlet />
          </div>
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
