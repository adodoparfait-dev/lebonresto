import { useEffect, useState } from "react";
import type { Restaurant } from "../data/restaurants";
import { supabase } from "./supabase";

export function useRestaurants() {
  const [restaurants, setRestaurants] = useState<Restaurant[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const [{ data: restaurantRows, error: restaurantsError }, { data: menuRows, error: menuError }] =
        await Promise.all([
          supabase.from("restaurants").select("*").order("name"),
          supabase.from("menu_items").select("*").order("position"),
        ]);

      if (cancelled) return;

      if (restaurantsError || menuError) {
        setError((restaurantsError ?? menuError)!.message);
        return;
      }

      setRestaurants(
        restaurantRows!.map((r) => ({
          id: r.id,
          name: r.name,
          cuisine: r.cuisine,
          quartier: r.quartier,
          address: r.address,
          pitch: r.pitch,
          color: r.color,
          pickupMinutes: r.pickup_minutes,
          menu: menuRows!
            .filter((m) => m.restaurant_id === r.id)
            .map((m) => ({
              id: m.id,
              name: m.name,
              description: m.description,
              price: Number(m.price),
              category: m.category,
            })),
        })),
      );
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { restaurants, error };
}
