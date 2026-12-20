import { ChevronRight, Clock, MapPin, Smartphone, UtensilsCrossed } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useDocumentMeta } from "../lib/useDocumentMeta";

export default function HomePage() {
  useDocumentMeta(
    "LeBonResto — Commande locale à Lyon",
    "Click & collect sans commission pour les restaurants lyonnais : prix fixe mensuel, zéro intermédiaire sur vos ventes, vos clients restent les vôtres.",
  );

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src="/hero-scallop.jpg"
          alt=""
          className="absolute inset-0 h-full w-full scale-105 object-cover blur-[2px] sm:blur-none"
        />
        <div className="absolute inset-0 bg-black/60 sm:bg-gradient-to-r sm:from-black/80 sm:via-black/55 sm:to-black/20" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-32">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--cream)] backdrop-blur">
              <UtensilsCrossed size={13} /> Fait à Lyon
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              La commande en ligne qui profite aux restaurants lyonnais,
              <span className="text-[var(--gold)]"> pas aux plateformes.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-white/85">
              Click &amp; collect, prix fixe plutôt que 30&nbsp;% de commission, et des
              outils pour que chaque restaurateur garde la main sur sa clientèle.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/restaurants"
                className="rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-[var(--wine-dark)] transition hover:brightness-110"
              >
                Découvrir les restaurants
              </Link>
              <Link
                to="/rejoindre"
                className="flex items-center gap-1 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Je suis restaurateur <ChevronRight size={16} />
              </Link>
            </div>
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
