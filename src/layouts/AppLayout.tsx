import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { MobileNav } from "./MobileNav";
import { useUserStore } from "../store/useUserStore";

export function AppLayout() {
  const theme = useUserStore((s) => s.theme);
  const isDark = theme === "dark";

  return (
    <div className={`${theme} ${isDark ? "bg-bg-primary text-text-primary" : "bg-bg-primary-light text-text-primary-light"}`}>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 pb-20 md:pb-0">
          <div className="max-w-5xl mx-auto p-4 md:p-8">
            <Outlet />
          </div>
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
