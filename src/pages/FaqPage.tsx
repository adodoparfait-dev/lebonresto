import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useDocumentMeta } from "../lib/useDocumentMeta";

const CLIENT_FAQ = [
  {
    q: "Comment je commande ?",
    a: "Vous choisissez un restaurant, vous composez votre commande, vous payez en ligne, puis vous passez la récupérer sur place à l'heure indiquée.",
  },
  {
    q: "Est-ce que vous livrez ?",
    a: "Non, LeBonResto fonctionne uniquement en click & collect : retrait sur place. Pas de frais de livraison sur votre ticket.",
  },
  {
    q: "Combien de temps avant que ma commande soit prête ?",
    a: "Chaque fiche restaurant affiche un temps de retrait estimé. En cas de forte affluence, ce délai peut être un peu plus long : c'est indiqué directement sur la page du restaurant.",
  },
  {
    q: "Comment je paie ?",
    a: "Par carte bancaire au moment de la commande. Les frais de carte bancaire habituels s'appliquent, comme sur n'importe quelle plateforme, et c'est vous qui les réglez — ils ne sont jamais prélevés sur les ventes du restaurant.",
  },
  {
    q: "Je peux annuler ou modifier ma commande ?",
    a: "Contactez-nous au plus vite à contact@lebonresto.fr en précisant le restaurant et l'heure de commande, on fera le lien avec l'établissement.",
  },
  {
    q: "Mes données sont-elles protégées ?",
    a: "Oui. Le détail est dans nos mentions légales et nos CGV. Votre email ne sert qu'à vous envoyer un reçu et, si vous l'acceptez, des offres du restaurant.",
  },
];

const RESTAURATEUR_FAQ = [
  {
    q: "Combien ça coûte ?",
    a: "Trois formules à prix fixe mensuel : Visibilité (29 €), Commande en ligne (59 €) et Premium (99 €). Zéro commission sur vos ventes, quel que soit le nombre de commandes.",
  },
  {
    q: "Il y a des frais cachés ?",
    a: "Non. Seuls les frais de carte bancaire habituels s'appliquent, et c'est le client qui les règle au paiement — jamais prélevés sur vos ventes.",
  },
  {
    q: "Comment je m'inscris ?",
    a: "Rendez-vous sur la page Rejoindre et laissez vos coordonnées. L'installation est offerte pour les premiers restaurants partenaires.",
  },
  {
    q: "Je m'engage sur combien de temps ?",
    a: "Aucun engagement de durée minimale. L'abonnement est mensuel, vous pouvez arrêter quand vous le souhaitez.",
  },
  {
    q: "Quelle zone couvrez-vous ?",
    a: "Lyon et ses environs pour le moment.",
  },
];

function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={item.q} className="rounded-xl border border-[var(--wine)]/10 bg-white">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
          >
            <span className="font-medium text-[var(--ink)]">{item.q}</span>
            <ChevronDown
              size={18}
              className={`shrink-0 text-[var(--wine)] transition-transform ${open === i ? "rotate-180" : ""}`}
            />
          </button>
          {open === i && (
            <p className="px-5 pb-4 text-sm text-[var(--ink-soft)]">{item.a}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default function FaqPage() {
  useDocumentMeta(
    "Questions fréquentes — LeBonResto",
    "Commande, retrait, paiement, abonnement restaurateur : les réponses aux questions les plus fréquentes sur LeBonResto.",
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-center font-display text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
        Questions fréquentes
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-[var(--ink-soft)]">
        Une question qui n'est pas là ? Écrivez-nous à{" "}
        <a href="mailto:contact@lebonresto.fr" className="underline">
          contact@lebonresto.fr
        </a>
        .
      </p>

      <h2 className="mt-10 font-display text-xl font-semibold text-[var(--ink)]">
        Pour les clients
      </h2>
      <div className="mt-4">
        <Accordion items={CLIENT_FAQ} />
      </div>

      <h2 className="mt-10 font-display text-xl font-semibold text-[var(--ink)]">
        Pour les restaurateurs
      </h2>
      <div className="mt-4">
        <Accordion items={RESTAURATEUR_FAQ} />
      </div>
    </div>
  );
}
