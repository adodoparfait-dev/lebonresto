export default function TabletOrderMockup() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-[1.75rem] border-[10px] border-[var(--ink)] bg-[var(--ink)] shadow-xl">
      <div className="rounded-2xl bg-white p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[var(--wine)]/10 px-2.5 py-1 text-[11px] font-semibold text-[var(--wine)]">
            Click &amp; Collect
          </span>
          <span className="font-display text-sm font-semibold text-[var(--ink)]">24,80 €</span>
        </div>

        <div className="mt-3 border-t border-[var(--wine)]/10 pt-3 text-xs text-[var(--ink-soft)]">
          <p className="font-semibold text-[var(--ink)]">Camille D.</p>
          <p>06 •• •• •• ••</p>
        </div>

        <div className="mt-3 space-y-2 border-t border-[var(--wine)]/10 pt-3 text-sm">
          <div className="flex justify-between">
            <span className="text-[var(--ink)]">1 × Quenelle sauce bisque</span>
            <span className="text-[var(--ink-soft)]">16,90 €</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--ink)]">1 × Salade lyonnaise</span>
            <span className="text-[var(--ink-soft)]">7,90 €</span>
          </div>
        </div>

        <div className="mt-3 flex justify-between border-t border-[var(--wine)]/10 pt-3 text-sm font-semibold text-[var(--ink)]">
          <span>Total</span>
          <span>24,80 €</span>
        </div>

        <button className="mt-4 w-full rounded-full bg-[var(--wine)] py-2 text-sm font-semibold text-[var(--cream)]">
          Accepter la commande
        </button>
      </div>
    </div>
  );
}
