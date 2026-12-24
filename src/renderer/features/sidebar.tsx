import { Link, useLocation } from "react-router-dom";
import LayoutDashboard from "../../assets/layout-dashboard.svg";
import LogOut from "../../assets/log-out.svg";
import MessageSquareText from "../../assets/message-square-text.svg";
import Package from "../../assets/package.svg";
import Settings from "../../assets/settings.svg";
import ShoppingBag from "../../assets/shopping-bag.svg";
import Truck from "../../assets/truck.svg";
import Users from "../../assets/users.svg";

const Sidebar: React.FC = () => {
  const location = useLocation();

  const NAV_ITEMS = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/quotes", label: "Cotações", icon: ShoppingBag },
    { to: "/suppliers", label: "Fornecedores", icon: Truck },
    { to: "/products", label: "Produtos", icon: Package },
    { to: "/chat", label: "Conversas", icon: MessageSquareText },
    { to: "/users", label: "Usuários", icon: Users },
  ] as const;

  return (
    <div className="flex h-full flex-col justify-between bg-sidebar px-4 py-6">
      <div>
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <MessageSquareText className="h-5 w-5"></MessageSquareText>
              </div>
              <span className="text-lg font-bold tracking-tight text-muted-foregroun">
                SAMR
              </span>
            </div>
            <p className="mt-2 text-xs font-medium text-muted-foreground">
              Sistema Automatizado de Mensagens de Rotina
            </p>
          </div>
        </div>
        <nav className="space-y-1" aria-label="Navegação principal">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
            const active =
              location.pathname === to || location.pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors text-muted-foreground ${
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="border-t border-sidebar-border pt-4">
        <Link
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors text-muted-foreground ${
            location.pathname.startsWith("/config")
              ? "bg-sidebar-primary text-sidebar-primary-foreground"
              : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          }`}
          to="/config"
        >
          <Settings className="h-4.5 w-4.5 shrink-0"></Settings>
          <span>Configurações</span>
        </Link>
        <Link
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors text-muted-foreground hover:bg-danger-soft hover:text-danger"
          onClick={async () => window.electron.set_token("")}
          to="/sign-in"
        >
          <LogOut className="h-4.5 w-4.5 shrink-0"></LogOut>
          <span>Sair</span>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
