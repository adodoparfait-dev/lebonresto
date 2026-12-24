import { Clock, MapPin, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import RestaurantPhoto from "../components/RestaurantPhoto";
import { CUISINES, DIETARY_TAGS, QUARTIERS, effectivePickupMinutes } from "../data/restaurants";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import { useRestaurants } from "../lib/useRestaurants";

export default function RestaurantsPage() {
  const { restaurants, error } = useRestaurants();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const quartier = searchParams.get("quartier");
  const [cuisine, setCuisine] = useState<string | null>(null);
  const [dietary, setDietary] = useState<string[]>([]);

  function toggleDietary(tag: string) {
    setDietary((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  }

  useDocumentMeta(
    quartier ? `Restaurants à ${quartier} — LeBonResto` : "Restaurants à Lyon — LeBonResto",
    "Restaurants lyonnais en click & collect, sans commission : parcourez les établissements partenaires par quartier ou par cuisine.",
  );

  function setQuartier(next: string | null) {
    setSearchParams(next ? { quartier: next } : {});
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (restaurants ?? []).filter((r) => {
      if (quartier && r.quartier !== quartier) return false;
      if (cuisine && r.cuisine !== cuisine) return false;
      if (dietary.length > 0 && !dietary.every((tag) => r.dietary.includes(tag))) return false;
      if (q && !r.name.toLowerCase().includes(q) && !r.cuisine.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [restaurants, query, quartier, cuisine, dietary]);

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center text-[var(--ink-soft)]">
        Impossible de charger les restaurants pour le moment. Réessaie dans un instant.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-[var(--ink)]">
        Restaurants à Lyon
      </h1>
      {restaurants !== null && restaurants.length === 0 ? (
        <p className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[var(--olive)]/10 px-3 py-1.5 text-sm font-medium text-[var(--olive-dark)]">
          🚀 Lancement à Lyon — les premiers restaurants arrivent très bientôt.
        </p>
      ) : (
        <p className="mt-2 text-[var(--ink-soft)]">
          {(restaurants ?? []).length} établissements partenaires, click &amp; collect sans frais de livraison.
        </p>
      )}

      {restaurants === null || restaurants.length > 0 ? (
        <>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-soft)]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Chercher un restaurant ou une cuisine..."
                className="w-full rounded-lg border border-[var(--wine)]/15 bg-white py-2.5 pl-9 pr-4 text-sm outline-none focus:border-[var(--wine)]/40"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <FilterChip label="Tous les quartiers" active={quartier === null} onClick={() => setQuartier(null)} />
            {QUARTIERS.map((q) => (
              <FilterChip key={q} label={q} active={quartier === q} onClick={() => setQuartier(q)} />
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <FilterChip label="Toutes les cuisines" active={cuisine === null} onClick={() => setCuisine(null)} subtle />
            {CUISINES.map((c) => (
              <FilterChip key={c} label={c} active={cuisine === c} onClick={() => setCuisine(c)} subtle />
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {DIETARY_TAGS.map((tag) => (
              <FilterChip
                key={tag}
                label={tag}
                active={dietary.includes(tag)}
                onClick={() => toggleDietary(tag)}
                subtle
                accent="olive"
              />
            ))}
          </div>
        </>
      ) : null}

      {restaurants === null ? (
        <p className="mt-16 text-center text-[var(--ink-soft)]">Chargement des restaurants...</p>
      ) : restaurants.length === 0 ? (
        <p className="mt-16 text-center text-[var(--ink-soft)]">
          On ouvre très bientôt à Lyon — revenez dans quelques jours, ou{" "}
          <Link to="/rejoindre" className="font-semibold text-[var(--wine)] underline">
            inscrivez votre restaurant
          </Link>
          .
        </p>
      ) : filtered.length === 0 ? (
        <p className="mt-16 text-center text-[var(--ink-soft)]">
          Aucun restaurant ne correspond à votre recherche.
        </p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <Link
              key={r.id}
              to={`/restaurant/${r.id}`}
              className="group overflow-hidden rounded-xl border border-[var(--wine)]/10 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <RestaurantPhoto restaurant={r} className="h-28 w-full text-3xl" />
              <div className="p-4">
                <p className="font-display text-lg font-black text-[var(--ink)]">{r.name}</p>
                <p className="mt-0.5 font-display text-sm italic text-[var(--olive)]">{r.cuisine}</p>
                <div className="mt-3 flex items-center gap-3 text-xs text-[var(--ink-soft)]">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} /> {r.quartier}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> ~{effectivePickupMinutes(r)} min
                  </span>
                  {r.rushMode && (
                    <span className="rounded-lg bg-[var(--gold)]/15 px-2 py-0.5 font-medium text-[var(--wine)]">
                      Forte affluence
                    </span>
                  )}
                </div>
                {r.dietary.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {r.dietary.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[var(--olive)]/30 bg-[var(--olive)]/10 px-2 py-0.5 text-[11px] font-medium text-[var(--olive)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
  subtle,
  accent,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  subtle?: boolean;
  accent?: "wine" | "olive";
}) {
  const activeClass =
    accent === "olive"
      ? "border-[var(--olive)] bg-[var(--olive)] text-[var(--cream)]"
      : "border-[var(--wine)] bg-[var(--wine)] text-[var(--cream)]";
  return (
    <button
      onClick={onClick}
      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
        active
          ? activeClass
          : subtle
            ? "border-[var(--wine)]/10 bg-white text-[var(--ink-soft)] hover:border-[var(--wine)]/30"
            : "border-[var(--wine)]/20 bg-white text-[var(--ink)] hover:border-[var(--wine)]/40"
      }`}
    >
      {label}
    </button>
  );
}
