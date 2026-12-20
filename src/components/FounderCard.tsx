export default function FounderCard() {
  return (
    <div className="mx-auto w-48 overflow-hidden rounded-2xl border border-[var(--wine)]/10 bg-white shadow-sm sm:w-56">
      <img
        src="/team/parfait-v2.jpg"
        alt="Parfait, fondateur de LeBonResto"
        className="aspect-square w-full object-cover"
      />
      <div className="bg-[var(--wine)] px-4 py-3 text-center">
        <p className="font-display font-semibold text-[var(--cream)]">Parfait</p>
        <p className="text-xs text-[var(--gold)]">Fondateur</p>
      </div>
    </div>
  );
}
