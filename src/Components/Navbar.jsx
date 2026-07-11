import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { API_URL } from "../config";
import Vd_icon from "../assets/vd-icon.png";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState({
    companyName: "Company",
    logoUrl: "",
  });
  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
    document.dir = lang === "ar" || lang === "ur" ? "rtl" : "ltr";
  };

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch(`${API_URL}/api/settings`);
        const data = await res.json();
        if (data.success && data.settings) {
          setSettings({
            companyName: data.settings.companyName || "Company",
            logoUrl: data.settings.logoUrl || "",
          });
        }
      } catch (err) {
        console.error("❌ Error fetching settings:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const navLinks = [
    { to: "/home", label: t("home") },
    { to: "/BusinessFormation", label: t("businessFormation") },
    { to: "/Visa", label: t("visaServices") },
    { to: "/ProServices", label: t("proServices") },
    { to: "/contact", label: t("contact") },
  ];

  const logoToShow = !loading && settings.logoUrl ? settings.logoUrl : !loading ? Vd_icon : "";

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <div className="section-shell flex flex-wrap items-center justify-between py-4">
        <Link to="/home" className="flex items-center gap-3 rounded-full">
          {loading ? (
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-blue-600 border-t-transparent"></div>
          ) : (
            <img
              src={logoToShow}
              className="h-10 w-10 rounded-full object-cover shadow-sm"
              alt="Logo"
              onError={(e) => {
                e.currentTarget.src = Vd_icon;
              }}
            />
          )}

          <div className="flex flex-col">
            <span className="text-lg font-semibold text-slate-900">
              {settings.companyName || "Bookings"}
            </span>
            <span className="text-sm text-slate-500">Visa & Business Advisory</span>
          </div>
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full border border-slate-200 p-2 text-slate-700 md:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive ? "bg-blue-600 text-white shadow-md" : "text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="ml-2 flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1">
            <button onClick={() => changeLang("en")} className="rounded-full px-2.5 py-1 text-sm font-semibold text-slate-600 hover:bg-white">EN</button>
            <button onClick={() => changeLang("ar")} className="rounded-full px-2.5 py-1 text-sm font-semibold text-slate-600 hover:bg-white">AR</button>
            <button onClick={() => changeLang("ru")} className="rounded-full px-2.5 py-1 text-sm font-semibold text-slate-600 hover:bg-white">RU</button>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
          >
            {t("logout") || "Logout"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="rounded-2xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700"
              >
                {link.label}
              </Link>
            ))}

            <div className="flex flex-wrap gap-2 pt-2">
              <button onClick={() => changeLang("en")} className="rounded-full border border-slate-200 px-3 py-2 text-sm">EN</button>
              <button onClick={() => changeLang("ar")} className="rounded-full border border-slate-200 px-3 py-2 text-sm">AR</button>
              <button onClick={() => changeLang("ru")} className="rounded-full border border-slate-200 px-3 py-2 text-sm">RU</button>
            </div>

            <button
              onClick={handleLogout}
              className="mt-2 rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-white"
            >
              {t("logout") || "Logout"}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
