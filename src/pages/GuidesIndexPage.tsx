import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { GUIDES } from "../data/guides";
import { useDocumentMeta } from "../lib/useDocumentMeta";

export default function GuidesIndexPage() {
  useDocumentMeta(
    "Guides Lyon — LeBonResto",
    "Nos guides pour mieux manger à Lyon : scènes culinaires, quartiers, et comment commander en click & collect.",
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-[var(--ink)]">Guides Lyon</h1>
      <p className="mt-2 text-[var(--ink-soft)]">
        Nos conseils pour mieux manger à Lyon, quartier par quartier et envie par envie.
      </p>

      <div className="mt-8 grid gap-4">
        {GUIDES.map((g) => (
          <Link
            key={g.slug}
            to={`/guide/${g.slug}`}
            className="group flex items-center justify-between gap-4 rounded-xl border border-[var(--wine)]/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div>
              <p className="font-display text-lg font-semibold text-[var(--ink)]">{g.title}</p>
              <p className="mt-1 text-sm text-[var(--ink-soft)]">{g.description}</p>
            </div>
            <ChevronRight size={18} className="shrink-0 text-[var(--wine)] opacity-60 transition group-hover:opacity-100" />
          </Link>
        ))}
      </div>
    </div>
  );
}
