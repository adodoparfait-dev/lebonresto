import { useState } from "react";

export default function RestaurantPhoto({
  restaurant,
  className,
}: {
  restaurant: { id: string; name: string; color: string };
  className: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center font-display font-semibold text-white ${className}`}
        style={{ background: restaurant.color }}
      >
        {restaurant.name.slice(0, 1)}
      </div>
    );
  }

  return (
    <img
      src={`/menu-photos/${restaurant.id}.jpg`}
      alt={restaurant.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
