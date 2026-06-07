import { Link, useLocation } from "react-router-dom";
import { Martini, BookOpen, Sparkles } from "lucide-react";

export default function NavBar() {
  const location = useLocation();
  const navItems = [
    { path: "/", label: "调酒台", icon: Martini },
    { path: "/daily", label: "每日推荐", icon: Sparkles },
    { path: "/diary", label: "调酒日记", icon: BookOpen },
  ];

  return (
    <header className="shrink-0 px-6 py-3 border-b border-[#D4AF37]/20 bg-gradient-to-r from-[#2C1810] via-[#1a0f0a] to-[#2C1810]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <div className="text-3xl">🍸</div>
          <div className="hidden sm:block">
            <h1 className="font-serif text-xl text-[#D4AF37] tracking-wide leading-tight">
              虚拟调酒台
            </h1>
            <p className="text-[#FFF8E7]/50 text-xs leading-tight">
              Virtual Cocktail Bar
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2 bg-[#0f0a07]/60 rounded-xl p-1 border border-[#D4AF37]/20">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#D4AF37] text-[#2C1810] shadow-lg shadow-[#D4AF37]/20"
                    : "text-[#FFF8E7]/60 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
