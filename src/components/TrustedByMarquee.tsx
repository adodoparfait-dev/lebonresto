// Ready to use once real restaurant partners exist — not wired into any page yet.
// Replace PLACEHOLDER_PARTNERS with real restaurant names/logos before using.
const PLACEHOLDER_PARTNERS = [
  "Votre restaurant ici",
  "Votre restaurant ici",
  "Votre restaurant ici",
  "Votre restaurant ici",
  "Votre restaurant ici",
  "Votre restaurant ici",
];

export default function TrustedByMarquee({ partners = PLACEHOLDER_PARTNERS }: { partners?: string[] }) {
  const track = [...partners, ...partners];

  return (
    <div className="overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-4">
        {track.map((name, i) => (
          <div
            key={i}
            className="flex h-16 w-44 shrink-0 items-center justify-center rounded-xl border border-dashed border-[var(--wine)]/20 bg-white px-4 text-center text-xs font-medium text-[var(--ink-soft)]"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
