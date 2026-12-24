import { Link, useParams } from "react-router-dom";
import { GUIDES } from "../data/guides";
import { useDocumentMeta } from "../lib/useDocumentMeta";

export default function GuidePage() {
  const { slug } = useParams();
  const guide = GUIDES.find((g) => g.slug === slug);

  useDocumentMeta(
    guide ? `${guide.title} — LeBonResto` : "Guide introuvable — LeBonResto",
    guide?.description,
  );

  if (!guide) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center text-[var(--ink-soft)]">
        Ce guide n'existe pas.{" "}
        <Link to="/guides" className="font-semibold text-[var(--wine)] underline">
          Voir tous les guides
        </Link>
        .
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <Link to="/guides" className="text-sm text-[var(--ink-soft)] underline hover:text-[var(--wine)]">
        ← Tous les guides
      </Link>
      <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-[var(--ink)]">
        {guide.title}
      </h1>
      <p className="mt-3 text-lg text-[var(--ink-soft)]">{guide.intro}</p>

      <div className="mt-8 space-y-6">
        {guide.sections.map((s) => (
          <div key={s.heading}>
            <h2 className="font-display text-xl font-semibold text-[var(--ink)]">{s.heading}</h2>
            <p className="mt-2 text-[var(--ink-soft)]">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-xl border border-[var(--wine)]/10 bg-[var(--cream-soft)] p-6 text-center">
        <p className="font-display text-lg font-semibold text-[var(--ink)]">
          Envie de découvrir les restaurants lyonnais en click & collect ?
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Link
            to="/restaurants"
            className="rounded-lg bg-[var(--wine)] px-5 py-2.5 text-sm font-semibold text-[var(--cream)] transition hover:bg-[var(--wine-dark)]"
          >
            Découvrir les restaurants
          </Link>
          <Link
            to="/rejoindre"
            className="rounded-lg bg-[var(--wine)]/10 px-5 py-2.5 text-sm font-semibold text-[var(--wine)] transition hover:bg-[var(--wine)]/15"
          >
            Je suis restaurateur
          </Link>
        </div>
      </div>
    </div>
  );
}
