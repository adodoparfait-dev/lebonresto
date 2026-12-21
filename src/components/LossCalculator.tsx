import { Calculator } from "lucide-react";
import { useState } from "react";

const COMMISSION_RATE = 0.28;
const COMMISSION_PERCENT = Math.round(COMMISSION_RATE * 100);

export default function LossCalculator() {
  const [orders, setOrders] = useState("");
  const [basket, setBasket] = useState("");

  const ordersNum = Number(orders) || 0;
  const basketNum = Number(basket) || 0;
  const monthlyLoss = ordersNum * basketNum * COMMISSION_RATE;
  const yearlyLoss = monthlyLoss * 12;
  const hasInput = ordersNum > 0 && basketNum > 0;

  return (
    <div className="rounded-2xl bg-[var(--olive)] p-6 text-[var(--cream)] sm:p-8">
      <div className="flex items-center gap-2">
        <Calculator size={18} />
        <h2 className="font-display text-xl font-semibold">Voici combien vous perdez chaque mois</h2>
      </div>
      <p className="mt-2 text-sm text-[var(--cream)]/80">
        Avec une commission moyenne d'environ {COMMISSION_PERCENT}% sur les{" "}
        <span className="font-semibold text-[var(--gold)]">plateformes de livraison classiques</span>.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--cream)]/70">
            Commandes par mois via les plateformes
          </span>
          <input
            type="number"
            min="0"
            inputMode="numeric"
            value={orders}
            onChange={(e) => setOrders(e.target.value)}
            placeholder="0"
            className="mt-1 w-full rounded-lg border border-[var(--cream)]/20 bg-[var(--olive-dark)] px-3 py-2.5 text-sm text-[var(--cream)] outline-none placeholder:text-[var(--cream)]/40 focus:border-[var(--cream)]/50"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--cream)]/70">
            Montant moyen d'une commande (€)
          </span>
          <input
            type="number"
            min="0"
            inputMode="decimal"
            value={basket}
            onChange={(e) => setBasket(e.target.value)}
            placeholder="0"
            className="mt-1 w-full rounded-lg border border-[var(--cream)]/20 bg-[var(--olive-dark)] px-3 py-2.5 text-sm text-[var(--cream)] outline-none placeholder:text-[var(--cream)]/40 focus:border-[var(--cream)]/50"
          />
        </label>
      </div>

      <div className="mt-6 rounded-xl bg-[var(--olive-dark)] p-5">
        {hasInput ? (
          <>
            <p className="text-sm text-[var(--cream)]/80">Perte estimée en commissions</p>
            <p className="mt-1 font-display text-3xl font-semibold">
              ~{monthlyLoss.toFixed(0)} €<span className="text-base font-normal text-[var(--cream)]/70"> / mois</span>
            </p>
            <p className="mt-1 text-sm text-[var(--cream)]/70">
              Soit environ {yearlyLoss.toFixed(0)} € sur un an.
            </p>
            <p className="mt-3 text-sm text-[var(--gold)]">
              Avec LeBonResto : zéro commission, un abonnement à prix fixe dès 29&nbsp;€/mois. Vous gardez cet argent.
            </p>
            <p className="mt-2 text-xs text-[var(--cream)]/60">
              Seuls les frais de carte bancaire restent, comme partout — réglés par le client, pas prélevés sur vos ventes.
            </p>
          </>
        ) : (
          <p className="text-sm text-[var(--cream)]/70">
            Entrez vos chiffres ci-dessus pour voir ce que les commissions vous coûtent vraiment.
          </p>
        )}
      </div>
    </div>
  );
}
