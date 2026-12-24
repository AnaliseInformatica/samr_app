import { ReactNode, useState } from "react";
import { Outlet } from "react-router-dom";
import Menu from "../../assets/menu.svg";
import { useNavbarContext } from "../navbar";
import Sidebar from "./sidebar";

export interface HomeOutletContext {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

const Home: React.FC = () => {
  const { props } = useNavbarContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="hidden z-40 w-64 shrink-0 border-r border-sidebar-border lg:block">
        <div className="sticky top-0 h-screen">
          <Sidebar />
        </div>
      </aside>
      {mobileOpen && (
        <div className="fixed z-40 inset-0 flex lg:hidden">
          <div
            className="fixed inset-0 bg-foreground/30 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-64 max-w-[80vw] shadow-xl">
            <Sidebar />
          </div>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky z-30 top-0 flex flex-wrap items-center justify-between gap-4 border-b border-border bg-card/90 px-4 py-4 backdrop-blur-sm sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              aria-label="Abrir menu"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-border bg-card p-2 text-foreground hover:bg-muted lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {props.title}
              </h1>
              {props.subtitle && (
                <p className="truncate text-xs text-muted-foreground sm:text-sm">
                  {props.subtitle}
                </p>
              )}
            </div>
          </div>
          {props.action && <div className="shrink-0">{props.action}</div>}
        </header>
        <main className="flex mx-auto w-full flex-1 py-6 px-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Home;
