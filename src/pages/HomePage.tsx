import { ChevronRight, Clock, MapPin, Smartphone, UtensilsCrossed } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import RestaurantPhoto from "../components/RestaurantPhoto";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import { useRestaurants } from "../lib/useRestaurants";

export default function HomePage() {
  const { restaurants } = useRestaurants();

  useDocumentMeta(
    "LeBonResto — Commande locale à Lyon",
    "Click & collect sans commission pour les restaurants lyonnais : prix fixe mensuel, zéro intermédiaire sur vos ventes, vos clients restent les vôtres.",
  );

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--wine)]/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--wine)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--wine)]">
              <UtensilsCrossed size={13} /> Fait à Lyon
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-[var(--ink)] sm:text-5xl">
              La commande en ligne qui profite aux restaurants lyonnais,
              <span className="text-[var(--wine)]"> pas aux plateformes.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-[var(--ink-soft)]">
              Click &amp; collect, prix fixe plutôt que 30&nbsp;% de commission, et des
              outils pour que chaque restaurateur garde la main sur sa clientèle.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/restaurants"
                className="rounded-full bg-[var(--wine)] px-6 py-3 text-sm font-semibold text-[var(--cream)] transition hover:bg-[var(--wine-dark)]"
              >
                Découvrir les restaurants
              </Link>
              <Link
                to="/rejoindre"
                className="flex items-center gap-1 rounded-full border border-[var(--wine)]/30 px-6 py-3 text-sm font-semibold text-[var(--wine)] transition hover:bg-[var(--wine)]/5"
              >
                Je suis restaurateur <ChevronRight size={16} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {(restaurants ?? []).slice(0, 4).map((r) => (
              <Link
                key={r.id}
                to={`/restaurant/${r.id}`}
                className="group overflow-hidden rounded-2xl border border-[var(--wine)]/10 bg-white text-left shadow-sm transition hover:shadow-md"
              >
                <RestaurantPhoto restaurant={r} className="h-20 w-full text-2xl" />
                <div className="p-3">
                  <p className="truncate text-sm font-semibold text-[var(--ink)]">{r.name}</p>
                  <p className="truncate text-xs text-[var(--ink-soft)]">{r.quartier}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi commander ici */}
      <section className="border-y border-[var(--wine)]/10 bg-[var(--cream-soft)] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-3">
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
          className="mt-6 inline-block rounded-full bg-[var(--wine)] px-6 py-3 text-sm font-semibold text-[var(--cream)] transition hover:bg-[var(--wine-dark)]"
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
    <div className="text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--wine)]/10 text-[var(--wine)]">
        {icon}
      </div>
      <h3 className="mt-3 font-semibold text-[var(--ink)]">{title}</h3>
      <p className="mt-1 text-sm text-[var(--ink-soft)]">{description}</p>
    </div>
  );
}
