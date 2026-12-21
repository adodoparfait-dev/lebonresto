import { ArrowLeft, Check, Clock, Minus, Plus, ShoppingBag } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import RestaurantPhoto from "../components/RestaurantPhoto";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import { useRestaurants } from "../lib/useRestaurants";
import { supabase } from "../lib/supabase";
import { effectivePickupMinutes } from "../data/restaurants";

const STRIPE_TEST_PAYMENT_LINK = "https://buy.stripe.com/test_5kQ14n5W4cyWgI46Nu9ws00";

export default function RestaurantDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { restaurants } = useRestaurants();
  const restaurant = restaurants?.find((r) => r.id === id);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [confirmed, setConfirmed] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [consent, setConsent] = useState(false);

  useDocumentMeta(
    restaurant ? `${restaurant.name} — Commander en ligne | LeBonResto` : "LeBonResto",
    restaurant
      ? `${restaurant.pitch} Click & collect, retrait en ~${effectivePickupMinutes(restaurant)} min, ${restaurant.address}.`
      : undefined,
    restaurant ? `https://lebonresto.fr/menu-photos/${restaurant.id}.jpg` : undefined,
  );

  useEffect(() => {
    if (!restaurant) return;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: restaurant.name,
      servesCuisine: restaurant.cuisine,
      address: {
        "@type": "PostalAddress",
        streetAddress: restaurant.address,
        addressLocality: "Lyon",
        addressCountry: "FR",
      },
      image: `https://lebonresto.fr/menu-photos/${restaurant.id}.jpg`,
      url: `https://lebonresto.fr/restaurant/${restaurant.id}`,
    });
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, [restaurant]);

  const categories = useMemo(() => {
    if (!restaurant) return [];
    const seen = new Set<string>();
    const order: string[] = [];
    for (const item of restaurant.menu) {
      if (!seen.has(item.category)) {
        seen.add(item.category);
        order.push(item.category);
      }
    }
    return order;
  }, [restaurant]);

  if (!restaurant) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="text-[var(--ink-soft)]">
          {restaurants === null ? "Chargement..." : "Ce restaurant n'existe pas (ou plus)."}
        </p>
        <Link to="/restaurants" className="mt-4 inline-block text-sm font-semibold text-[var(--wine)] underline">
          Retour aux restaurants
        </Link>
      </div>
    );
  }

  const itemCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = restaurant.menu.reduce((sum, item) => sum + (cart[item.id] ?? 0) * item.price, 0);

  function addItem(itemId: string) {
    setCart((c) => ({ ...c, [itemId]: (c[itemId] ?? 0) + 1 }));
  }
  function removeItem(itemId: string) {
    setCart((c) => {
      const next = { ...c, [itemId]: Math.max(0, (c[itemId] ?? 0) - 1) };
      if (next[itemId] === 0) delete next[itemId];
      return next;
    });
  }

  function handleOrder(e: React.MouseEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setEmailError(true);
      return;
    }
    setEmailError(false);

    supabase
      .from("order_leads")
      .insert({
        restaurant_id: restaurant!.id,
        email: email.trim(),
        marketing_consent: consent,
        total,
      })
      .then(({ error }) => {
        if (error) console.error("Could not save order lead:", error.message);
      });

    window.open(STRIPE_TEST_PAYMENT_LINK, "_blank", "noopener,noreferrer");
    setConfirmed(true);
  }

  if (confirmed) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--wine)]/10 text-[var(--wine)]">
          <Check size={28} />
        </div>
        <h1 className="mt-5 font-display text-2xl font-semibold text-[var(--ink)]">
          Paiement ouvert dans un nouvel onglet
        </h1>
        <p className="mt-2 text-[var(--ink-soft)]">
          Une fois le paiement test confirmé, {restaurant.name} recevrait votre commande de{" "}
          {total.toFixed(2)}&nbsp;€ et la préparerait pour un retrait dans ~{effectivePickupMinutes(restaurant)} minutes.
        </p>
        <Link
          to="/restaurants"
          className="mt-6 rounded-lg bg-[var(--wine)] px-6 py-3 text-sm font-semibold text-[var(--cream)]"
        >
          Voir d'autres restaurants
        </Link>
      </div>
    );
  }

  return (
    <div>
      <RestaurantPhoto restaurant={restaurant} className="h-36 w-full text-3xl sm:h-44" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Link
          to="/restaurants"
          className="mt-4 flex items-center gap-1 text-sm font-medium text-[var(--ink-soft)] hover:text-[var(--wine)]"
        >
          <ArrowLeft size={15} /> Tous les restaurants
        </Link>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-3 border-b border-[var(--wine)]/10 pb-6">
          <div>
            <h1 className="font-display text-3xl font-semibold text-[var(--ink)]">{restaurant.name}</h1>
            <p className="mt-1 text-[var(--ink-soft)]">{restaurant.pitch}</p>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">{restaurant.address}</p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className="flex items-center gap-1.5 rounded-lg bg-[var(--olive)]/10 px-3 py-1.5 text-sm font-medium text-[var(--olive)]">
              <Clock size={14} /> Retrait en ~{effectivePickupMinutes(restaurant)} min
            </span>
            {restaurant.rushMode && (
              <span className="rounded-lg bg-[var(--gold)]/15 px-3 py-1 text-xs font-medium text-[var(--wine)]">
                Forte affluence en ce moment
              </span>
            )}
          </div>
        </div>

        <div className="grid gap-10 py-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-8">
            {categories.map((category) => (
              <div key={category}>
                <h2 className="font-display text-lg font-semibold text-[var(--ink)]">{category}</h2>
                <div className="mt-3 divide-y divide-[var(--wine)]/10 rounded-xl border border-[var(--wine)]/10 bg-white">
                  {restaurant.menu
                    .filter((item) => item.category === category)
                    .map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-4 p-4">
                        <div className="min-w-0">
                          <p className="font-medium text-[var(--ink)]">{item.name}</p>
                          <p className="text-sm text-[var(--ink-soft)]">{item.description}</p>
                          <p className="mt-1 text-sm font-semibold text-[var(--wine)]">
                            {item.price.toFixed(2)} €
                          </p>
                        </div>
                        {cart[item.id] ? (
                          <div className="flex shrink-0 items-center gap-2">
                            <button
                              onClick={() => removeItem(item.id)}
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--wine)]/20 text-[var(--wine)]"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-4 text-center text-sm font-semibold">{cart[item.id]}</span>
                            <button
                              onClick={() => addItem(item.id)}
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--wine)] text-[var(--cream)]"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => addItem(item.id)}
                            className="shrink-0 rounded-lg border border-[var(--wine)]/20 px-3 py-1.5 text-xs font-semibold text-[var(--wine)] hover:bg-[var(--wine)]/5"
                          >
                            Ajouter
                          </button>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-xl border border-[var(--wine)]/10 bg-white p-5 lg:sticky lg:top-24">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-[var(--ink)]">
              <ShoppingBag size={18} /> Votre commande
            </h2>
            {itemCount === 0 ? (
              <p className="mt-3 text-sm text-[var(--ink-soft)]">
                Ajoutez des plats depuis le menu pour commencer votre commande en click &amp; collect.
              </p>
            ) : (
              <>
                <div className="mt-3 space-y-2 text-sm">
                  {restaurant.menu
                    .filter((item) => cart[item.id])
                    .map((item) => (
                      <div key={item.id} className="flex justify-between text-[var(--ink)]">
                        <span>
                          {cart[item.id]} × {item.name}
                        </span>
                        <span>{(item.price * cart[item.id]).toFixed(2)} €</span>
                      </div>
                    ))}
                </div>
                <div className="mt-4 flex justify-between border-t border-[var(--wine)]/10 pt-3 font-semibold text-[var(--ink)]">
                  <span>Total</span>
                  <span>{total.toFixed(2)} €</span>
                </div>

                <div className="mt-4 border-t border-[var(--wine)]/10 pt-4">
                  <label className="text-xs font-semibold text-[var(--ink)]">Votre email (pour le reçu)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                    className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${
                      emailError ? "border-red-400" : "border-[var(--wine)]/15 focus:border-[var(--wine)]/40"
                    }`}
                  />
                  {emailError && (
                    <p className="mt-1 text-xs text-red-600">Entre une adresse email valide pour continuer.</p>
                  )}
                  <label className="mt-2 flex items-start gap-2 text-xs text-[var(--ink-soft)]">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5"
                    />
                    J'accepte de recevoir des offres de {restaurant.name} par email (facultatif).
                  </label>
                </div>

                <button
                  onClick={handleOrder}
                  className="mt-4 w-full rounded-lg bg-[var(--wine)] py-2.5 text-center text-sm font-semibold text-[var(--cream)] hover:bg-[var(--wine-dark)]"
                >
                  Commander — retrait sur place
                </button>
                <p className="mt-2 text-center text-xs text-[var(--ink-soft)]">
                  Paiement en mode test Stripe. Utilise la carte 4242 4242 4242 4242, toute date future, tout CVC.
                </p>
              </>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
