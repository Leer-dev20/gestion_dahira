import { Link, useLocation } from "react-router-dom";
import { Users, Home, LayoutGrid, Coins } from "lucide-react";

const Header = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Accueil", icon: Home },
    { path: "/cellules", label: "Cellules", icon: LayoutGrid },
    { path: "/membres", label: "Membres", icon: Users },
    { path: "/cotisations", label: "Cotisations", icon: Coins },
  ];

  return (
    <header className="border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full gradient-hero flex items-center justify-center shadow-elegant">
            <span className="text-primary-foreground font-display font-bold text-lg">DK</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="font-display font-bold text-foreground text-lg leading-tight">
              Dahira Khidmatoul Khadim
            </h1>
            <p className="text-xs text-muted-foreground">Casablanca</p>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-elegant"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Header;
