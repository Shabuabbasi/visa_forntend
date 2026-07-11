import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Mail, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { API_URL } from "../config";

const Footer = () => {
  const [settings, setSettings] = useState({
    companyName: "Bookings",
    footer: {
      email: "info@services.com",
      phone: "+971 50 000 0000",
      address: "Dubai, UAE",
    },
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch(`${API_URL}/api/settings`);
        const data = await res.json();
        if (data.success && data.settings) {
          setSettings((prev) => ({
            ...prev,
            ...data.settings,
            footer: {
              ...prev.footer,
              ...data.settings.footer,
            },
          }));
        }
      } catch (err) {
        console.error("❌ Error fetching settings:", err);
      }
    };

    fetchSettings();
  }, []);

  return (
    <footer className="border-t border-slate-200 bg-slate-950 px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="section-shell">
        <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur lg:grid-cols-[1.1fr_0.7fr_0.8fr]">
          <div>
            <h2 className="text-2xl font-bold">{settings.companyName}</h2>
            <p className="mt-3 max-w-md text-sm leading-7 text-slate-300">
              Business formation, visa processing, PRO support, and advisory services all in one place.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <div className="flex flex-col gap-2 text-sm text-slate-300">
              <Link to="/home" className="transition hover:text-amber-300">Home</Link>
              <Link to="/BusinessFormation" className="transition hover:text-amber-300">Business Formation</Link>
              <Link to="/Visa" className="transition hover:text-amber-300">Visa Services</Link>
              <Link to="/ProServices" className="transition hover:text-amber-300">PRO Services</Link>
              <Link to="/contact" className="transition hover:text-amber-300">Contact</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact</h3>
            <div className="flex flex-col gap-3 text-sm text-slate-300">
              <a href={`mailto:${settings.footer?.email}`} className="flex items-center gap-2 transition hover:text-amber-300">
                <Mail size={16} /> {settings.footer?.email}
              </a>
              <a href={`tel:${settings.footer?.phone}`} className="flex items-center gap-2 transition hover:text-amber-300">
                <Phone size={16} /> {settings.footer?.phone}
              </a>
              <p className="text-sm">{settings.footer?.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 md:flex-row">
          <div className="flex gap-4">
            <a href="#" className="transition hover:text-amber-300"><Facebook size={18} /></a>
            <a href="#" className="transition hover:text-amber-300"><Twitter size={18} /></a>
            <a href="#" className="transition hover:text-amber-300"><Instagram size={18} /></a>
          </div>
          <p>© {new Date().getFullYear()} {settings.companyName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
