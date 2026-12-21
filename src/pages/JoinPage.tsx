import { Check, Mail, Phone, TriangleAlert } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import LossCalculator from "../components/LossCalculator";
import FounderCard from "../components/FounderCard";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mljbendz";

const FORMULAS = [
  {
    name: "Visibilité",
    price: 29,
    description: "Une page vitrine professionnelle pour être trouvé en ligne.",
    features: ["Page restaurant avec menu et photos", "Référencement local Lyon", "Fiche mise à jour en continu"],
  },
  {
    name: "Commande en ligne",
    price: 59,
    description: "Le click & collect, sans commission sur les ventes.",
    features: ["Tout Visibilité", "Commande et paiement en ligne", "Gestion des créneaux de retrait"],
    highlight: true,
  },
  {
    name: "Premium",
    price: 99,
    description: "Pour développer une vraie relation avec vos clients.",
    features: ["Tout Commande en ligne", "Mise en avant sur la plateforme", "Emailing et promotions ciblées"],
  },
];

export default function JoinPage() {
  useDocumentMeta(
    "Rejoignez les restaurants partenaires — LeBonResto",
    "Un abonnement à prix fixe, zéro commission sur vos ventes, et vos clients qui restent les vôtres.",
  );

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedFormula, setSelectedFormula] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function chooseFormula(name: string) {
    setSelectedFormula(name);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    formRef.current?.querySelector<HTMLInputElement>('input[name="restaurant"]')?.focus();
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const form = e.currentTarget;
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("request failed");
      setSubmitted(true);
    } catch {
      setError(
        "Impossible d'envoyer votre demande pour le moment. Réessayez, ou contactez-nous directement.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <h1 className="font-display text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
          Rejoignez les restaurants partenaires
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-[var(--ink-soft)]">
          Un prix fixe, pas de commission, et vos clients qui restent les vôtres.
          Installation offerte pour les premiers restaurants partenaires.
        </p>
        <p className="mx-auto mt-2 max-w-xl text-xs text-[var(--ink-soft)]/70">
          Seuls les frais de carte bancaire s'appliquent, comme partout — et c'est le client qui les règle au paiement, pas vous.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {FORMULAS.map((f) => (
          <button
            key={f.name}
            type="button"
            onClick={() => chooseFormula(f.name)}
            className={`rounded-xl border p-6 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
              f.highlight
                ? "border-[var(--wine)] bg-[var(--wine)] text-[var(--cream)] shadow-md"
                : "border-[var(--wine)]/10 bg-white text-[var(--ink)]"
            } ${selectedFormula === f.name ? "ring-2 ring-[var(--gold)] ring-offset-2" : ""}`}
          >
            {f.highlight && (
              <span className="rounded-lg bg-[var(--cream)]/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide">
                Le plus choisi
              </span>
            )}
            <h2 className="mt-2 font-display text-xl font-semibold">{f.name}</h2>
            <p className={`mt-1 text-sm ${f.highlight ? "text-[var(--cream)]/85" : "text-[var(--ink-soft)]"}`}>
              {f.description}
            </p>
            <p className="mt-4">
              <span className="font-display text-3xl font-semibold">{f.price} €</span>
              <span className={f.highlight ? "text-[var(--cream)]/80" : "text-[var(--ink-soft)]"}> /mois</span>
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {f.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <Check size={15} className="mt-0.5 shrink-0" />
                  {feat}
                </li>
              ))}
            </ul>
          </button>
        ))}
      </div>
      {selectedFormula && (
        <p className="mt-4 text-center text-sm text-[var(--ink-soft)]">
          Formule sélectionnée : <span className="font-semibold text-[var(--wine)]">{selectedFormula}</span>
        </p>
      )}

      <div className="mx-auto mt-10 max-w-2xl">
        <LossCalculator />
      </div>

      <div className="mx-auto mt-16 max-w-2xl text-center">
        <FounderCard />
        <p className="mx-auto mt-6 max-w-xl font-display text-lg italic leading-relaxed text-[var(--ink)]">
          "Tout est parti d'une énième commande sur <span className="text-[var(--olive)] not-italic">Uber Eats</span>, et d'un petit calcul : le
          restaurateur payait cher pour être noyé parmi des milliers d'autres, sans jamais
          connaître ses clients. Lyon mérite une plateforme pensée pour elle."
        </p>
        <p className="mt-3 text-sm font-semibold text-[var(--wine)]">— Parfait, fondateur de LeBonResto</p>
      </div>

      <div className="mx-auto mt-16 max-w-xl">
        <h2 className="text-center font-display text-2xl font-semibold text-[var(--ink)]">
          On en discute ?
        </h2>
        <p className="mt-2 text-center text-[var(--ink-soft)]">
          Laissez vos coordonnées, on vous recontacte pour en parler — sans engagement.
        </p>

        {submitted ? (
          <div className="mt-6 rounded-xl border border-[var(--wine)]/10 bg-white p-6 text-center">
            <Check className="mx-auto text-[var(--wine)]" size={28} />
            <p className="mt-2 font-semibold text-[var(--ink)]">Merci !</p>
            <p className="mt-1 text-sm text-[var(--ink-soft)]">
              Votre demande a bien été envoyée, on vous recontacte très vite.
            </p>
          </div>
        ) : (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="mt-6 space-y-3 rounded-xl border border-[var(--wine)]/10 bg-white p-6"
          >
            {selectedFormula && <input type="hidden" name="formule" value={selectedFormula} />}
            <input
              required
              name="restaurant"
              placeholder="Nom du restaurant"
              className="w-full rounded-lg border border-[var(--wine)]/15 px-3 py-2.5 text-sm outline-none focus:border-[var(--wine)]/40"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-soft)]" />
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="Email"
                  className="w-full rounded-lg border border-[var(--wine)]/15 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[var(--wine)]/40"
                />
              </div>
              <div className="relative">
                <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-soft)]" />
                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="Téléphone"
                  className="w-full rounded-lg border border-[var(--wine)]/15 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[var(--wine)]/40"
                />
              </div>
            </div>
            <textarea
              key={selectedFormula ?? "default"}
              name="message"
              defaultValue={selectedFormula ? `Je suis intéressé par la formule ${selectedFormula}.` : ""}
              placeholder="Quelques mots sur votre restaurant (optionnel)"
              rows={3}
              className="w-full resize-none rounded-lg border border-[var(--wine)]/15 px-3 py-2.5 text-sm outline-none focus:border-[var(--wine)]/40"
            />
            {error && (
              <div className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                <TriangleAlert size={15} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-[var(--wine)] py-2.5 text-sm font-semibold text-[var(--cream)] hover:bg-[var(--wine-dark)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Envoi..." : "Être recontacté"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
