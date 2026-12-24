import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Logo from "./components/Logo";
import HomePage from "./pages/HomePage";
import RestaurantsPage from "./pages/RestaurantsPage";
import RestaurantDetailPage from "./pages/RestaurantDetailPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import JoinPage from "./pages/JoinPage";
import MentionsLegalesPage from "./pages/MentionsLegalesPage";
import CGVPage from "./pages/CGVPage";
import FaqPage from "./pages/FaqPage";
import AdminRushPage from "./pages/AdminRushPage";
import GuidesIndexPage from "./pages/GuidesIndexPage";
import GuidePage from "./pages/GuidePage";

const NAV = [
  { to: "/", label: "Accueil" },
  { to: "/restaurants", label: "Restaurants" },
  { to: "/comment", label: "Comment ça marche" },
];

declare global {
  interface Window {
    goatcounter?: { count: (opts?: { path?: string }) => void };
  }
}

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    window.goatcounter?.count({ path: pathname + search });
  }, [pathname, search]);
  return null;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <header className="sticky top-0 z-40 border-b border-[var(--wine)]/10 bg-[var(--cream)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 font-display text-xl font-semibold text-[var(--wine)]"
          >
            <Logo size={26} />
            LeBonResto
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {NAV.map(({ to, label }) => (
              <Link
                key={label}
                to={to}
                className={`text-sm font-medium transition hover:text-[var(--wine)] ${
                  location.pathname === to ? "text-[var(--wine)]" : "text-[var(--ink-soft)]"
                }`}
              >
                {label}
              </Link>
            ))}
            <Link
              to="/rejoindre"
              className="rounded-lg bg-[var(--wine)] px-4 py-2 text-sm font-semibold text-[var(--cream)] transition hover:bg-[var(--wine-dark)]"
            >
              Rejoindre comme restaurateur
            </Link>
          </nav>

          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--wine)] md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-1 border-t border-[var(--wine)]/10 px-4 pb-4 md:hidden">
            {NAV.map(({ to, label }) => (
              <Link
                key={label}
                to={to}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-2.5 text-left text-sm font-medium text-[var(--ink)] hover:bg-[var(--cream-soft)]"
              >
                {label}
              </Link>
            ))}
            <Link
              to="/rejoindre"
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-lg bg-[var(--wine)] px-2 py-2.5 text-left text-sm font-semibold text-[var(--cream)]"
            >
              Rejoindre comme restaurateur
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/restaurants" element={<RestaurantsPage />} />
          <Route path="/restaurant/:id" element={<RestaurantDetailPage />} />
          <Route path="/comment" element={<HowItWorksPage />} />
          <Route path="/rejoindre" element={<JoinPage />} />
          <Route path="/mentions" element={<MentionsLegalesPage />} />
          <Route path="/cgv" element={<CGVPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/guides" element={<GuidesIndexPage />} />
          <Route path="/guide/:slug" element={<GuidePage />} />
          <Route path="/admin/rush" element={<AdminRushPage />} />
        </Routes>
      </main>

      <footer className="border-t border-[var(--wine)]/10 bg-[var(--cream-soft)] py-8">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-[var(--ink-soft)] sm:px-6">
          <div className="flex items-center justify-center gap-1.5">
            <Logo size={18} />
            <p className="font-display text-base text-[var(--wine)]">LeBonResto</p>
          </div>
          <p className="mt-1">La commande locale, par et pour les restaurateurs lyonnais.</p>
          <p className="mt-3 text-xs">Lyon, France.</p>
          <div className="mt-2 flex items-center justify-center gap-3 text-xs">
            <Link to="/mentions" className="underline hover:text-[var(--wine)]">
              Mentions légales
            </Link>
            <Link to="/cgv" className="underline hover:text-[var(--wine)]">
              CGV
            </Link>
            <Link to="/faq" className="underline hover:text-[var(--wine)]">
              FAQ
            </Link>
            <Link to="/guides" className="underline hover:text-[var(--wine)]">
              Guides
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
