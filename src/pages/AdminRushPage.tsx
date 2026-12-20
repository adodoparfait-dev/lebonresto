import { useState } from "react";
import { effectivePickupMinutes } from "../data/restaurants";
import { supabase } from "../lib/supabase";
import { useRestaurants } from "../lib/useRestaurants";

export default function AdminRushPage() {
  const { restaurants, error, refetch } = useRestaurants();
  const [password, setPassword] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function toggle(restaurantId: string, newValue: boolean) {
    if (!password) {
      setMessage("Entre d'abord le mot de passe.");
      return;
    }
    setBusyId(restaurantId);
    setMessage(null);
    const { error: rpcError } = await supabase.rpc("toggle_rush_mode", {
      p_restaurant_id: restaurantId,
      p_password: password,
      p_new_value: newValue,
    });
    setBusyId(null);
    if (rpcError) {
      setMessage(rpcError.message.includes("permission") || rpcError.message.includes("mot de passe")
        ? "Mot de passe incorrect."
        : `Erreur : ${rpcError.message}`);
      return;
    }
    await refetch();
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <h1 className="font-display text-2xl font-semibold text-[var(--ink)]">Mode rush (interne)</h1>
      <p className="mt-2 text-sm text-[var(--ink-soft)]">
        À utiliser quand un restaurant t'appelle pour dire qu'il est débordé : active son mode rush, le
        site ajoute automatiquement 15&nbsp;min au délai affiché. Page non liée sur le site, réservée à toi.
      </p>

      <label className="mt-6 block text-xs font-semibold text-[var(--ink)]">Mot de passe</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="mt-1 w-full rounded-lg border border-[var(--wine)]/15 px-3 py-2 text-sm outline-none focus:border-[var(--wine)]/40"
      />
      {message && <p className="mt-2 text-sm text-red-600">{message}</p>}

      {error && <p className="mt-6 text-sm text-red-600">Erreur de chargement : {error}</p>}

      <div className="mt-6 space-y-2">
        {restaurants?.map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-[var(--wine)]/10 bg-white p-4"
          >
            <div>
              <p className="font-medium text-[var(--ink)]">{r.name}</p>
              <p className="text-xs text-[var(--ink-soft)]">
                ~{effectivePickupMinutes(r)} min affichés {r.rushMode && "(+15 rush)"}
              </p>
            </div>
            <button
              disabled={busyId === r.id}
              onClick={() => toggle(r.id, !r.rushMode)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${
                r.rushMode
                  ? "bg-[var(--wine)] text-[var(--cream)]"
                  : "border border-[var(--wine)]/20 text-[var(--wine)]"
              }`}
            >
              {busyId === r.id ? "..." : r.rushMode ? "Désactiver" : "Activer rush"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
