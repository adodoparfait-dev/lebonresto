import { ChevronRight, Clock, MapPin, Search, Smartphone } from "lucide-react";
import type { FormEvent, ReactNode } from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { QUARTIERS } from "../data/restaurants";
import { useDocumentMeta } from "../lib/useDocumentMeta";

export default function HomePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [quartier, setQuartier] = useState("");

  useDocumentMeta(
    "LeBonResto — Commande locale à Lyon",
    "Click & collect sans commission pour les restaurants lyonnais : prix fixe mensuel, zéro intermédiaire sur vos ventes, vos clients restent les vôtres.",
  );

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("q", search.trim());
    if (quartier) params.set("quartier", quartier);
    const qs = params.toString();
    navigate(qs ? `/restaurants?${qs}` : "/restaurants");
  }

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[var(--wine)]/10">
        <div className="relative h-64 overflow-hidden sm:h-[28rem] lg:h-[42rem]">
          <img
            src="/hero-scallop.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[center_70%]"
          />
          <form
            onSubmit={handleSearch}
            className="absolute left-1/2 top-1 flex w-11/12 max-w-sm -translate-x-1/2 items-center gap-2 rounded-lg bg-white px-4 py-2 shadow-md sm:top-2 sm:max-w-md"
          >
            <Search size={16} className="shrink-0 text-[var(--ink-soft)]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Chercher un restaurant ou un plat..."
              className="w-full min-w-0 bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[var(--ink-soft)]"
            />
            <div className="h-5 w-px shrink-0 bg-[var(--wine)]/15" />
            <select
              value={quartier}
              onChange={(e) => setQuartier(e.target.value)}
              className="shrink-0 bg-transparent text-xs text-[var(--ink-soft)] outline-none"
            >
              <option value="">Tous quartiers</option>
              {QUARTIERS.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
          </form>
        </div>
        <div className="mx-auto max-w-6xl px-4 pt-8 text-center sm:px-6">
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/restaurants"
              className="rounded-lg bg-[var(--wine)] px-6 py-3 text-sm font-semibold text-[var(--cream)] transition hover:bg-[var(--wine-dark)]"
            >
              Découvrir les restaurants
            </Link>
            <Link
              to="/rejoindre"
              className="flex items-center gap-1 rounded-lg bg-[var(--wine)]/10 px-6 py-3 text-sm font-semibold text-[var(--wine)] transition hover:bg-[var(--wine)]/15"
            >
              Je suis restaurateur <ChevronRight size={16} />
            </Link>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-4 py-10 text-center sm:px-6 sm:py-14">
          <h1 className="font-display text-4xl font-black leading-tight text-[var(--ink)] sm:text-5xl">
            La commande locale qui profite aux Lyonnais,
            <span className="text-[var(--olive)]"> pas aux plateformes.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-lg text-[var(--ink-soft)]">
            Click &amp; collect à prix fixe, zéro commission pour les restaurants.
          </p>
        </div>
      </section>

      {/* Pourquoi commander ici */}
      <section className="bg-[var(--wine-dark)] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-3">
            <Feature
              icon={<MapPin size={22} />}
              title="Vrais restos lyonnais"
              description="Des adresses de quartier, pas des dark kitchens anonymes."
            />
            <Feature
              icon={<Clock size={22} />}
              title="Prêt à l'heure"
              description="Vous commandez, on vous dit quand c'est prêt. Zéro attente au comptoir."
            />
            <Feature
              icon={<Smartphone size={22} />}
              title="Sans frais caché"
              description="Retrait sur place, pas de frais de livraison sur votre ticket."
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
          Vous tenez un restaurant à Lyon ?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[var(--ink-soft)]">
          Prix fixe, zéro commission sur vos ventes, et vos clients qui restent les vôtres.
        </p>
        <Link
          to="/rejoindre"
          className="mt-6 inline-block rounded-lg bg-[var(--wine)] px-6 py-3 text-sm font-semibold text-[var(--cream)] transition hover:bg-[var(--wine-dark)]"
        >
          Voir les formules
        </Link>
      </section>
    </div>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-[var(--cream)]/15 p-6 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--cream)]/10 text-[var(--gold)]">
        {icon}
      </div>
      <h3 className="mt-4 font-display text-lg font-bold text-[var(--cream)]">{title}</h3>
      <p className="mt-2 text-sm text-[var(--cream)]/80">{description}</p>
    </div>
  );
}
