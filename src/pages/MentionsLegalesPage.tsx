import { useDocumentMeta } from "../lib/useDocumentMeta";

export default function MentionsLegalesPage() {
  useDocumentMeta("Mentions légales — LeBonResto");

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-[var(--ink)]">Mentions légales</h1>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Éditeur du site</h2>
        <p className="mt-2 text-[var(--ink-soft)]">
          LeBonResto est édité par ADODO-DAHOUE Kossi Parfait, entrepreneur individuel
          (micro-entreprise), domicilié à Lyon.
        </p>
        <ul className="mt-3 space-y-1 text-sm text-[var(--ink-soft)]">
          <li>SIRET : 944 905 090 00014</li>
          <li>Contact : contact@lebonresto.fr</li>
          <li>Directeur de la publication : Kossi Parfait Adodo-Dahoue</li>
          <li>TVA non applicable, article 293 B du Code général des impôts</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Hébergement</h2>
        <p className="mt-2 text-[var(--ink-soft)]">
          Le site est hébergé par GitHub, Inc. — 88 Colin P Kelly Jr Street, San Francisco,
          CA 94107, États-Unis.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Propriété intellectuelle</h2>
        <p className="mt-2 text-[var(--ink-soft)]">
          L'ensemble des contenus présents sur ce site (textes, logo, mise en page) est la
          propriété de l'éditeur, sauf mention contraire. Toute reproduction sans autorisation
          préalable est interdite.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Données personnelles</h2>
        <p className="mt-2 text-[var(--ink-soft)]">
          Le formulaire de contact de la page "Rejoindre" collecte le nom du restaurant, une
          adresse email, un numéro de téléphone et un message optionnel, dans le seul but de
          vous recontacter. Ces données sont transmises via le service tiers Formspree.
        </p>
        <p className="mt-2 text-[var(--ink-soft)]">
          Lors d'une commande, votre adresse email est transmise au restaurant partenaire
          concerné, pour qu'il puisse vous recontacter et, si vous l'avez expressément accepté
          via la case à cocher dédiée, vous proposer ses offres. Cette donnée n'est partagée
          avec aucun autre restaurant ni aucun tiers.
        </p>
        <p className="mt-2 text-[var(--ink-soft)]">
          Ces données ne sont ni revendues ni utilisées à d'autres fins. Vous pouvez demander
          l'accès, la rectification ou la suppression de vos données en écrivant à l'adresse de
          contact ci-dessus.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Cookies</h2>
        <p className="mt-2 text-[var(--ink-soft)]">
          Ce site n'utilise pas de cookies de suivi ou de mesure d'audience.
        </p>
      </section>
    </div>
  );
}
