import { NavLink } from "react-router-dom";

const menuItems = [
  { label: "Beranda", href: "/" },
  { label: "Konsultasi", href: "/konsultasi" },
  { label: "Katalog", href: "/katalog" },
];

const activeStyle = "text-brand-600 font-semibold";
const defaultStyle = "text-stone-600 hover:text-brand-500";

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center gap-4">
        <NavLink to="/" className="flex items-center gap-2 shrink-0">
          <span className="text-2xl">🌸</span>
          <span className="font-display font-bold text-xl text-brand-600">GlowMatch</span>
        </NavLink>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {menuItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === "/"}
              className={({ isActive }) => `transition-all duration-200 ${isActive ? activeStyle : defaultStyle}`}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/login" className={({ isActive }) => `transition-all duration-200 ${isActive ? activeStyle : defaultStyle}`}>
            Admin
          </NavLink>
        </nav>

        <NavLink
          to="/konsultasi"
          className="bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-[0_10px_30px_-10px_rgba(240,77,110,0.35)] transition"
        >
          Mulai Konsultasi
        </NavLink>
      </div>
    </header>
  );
};

export default Header;
