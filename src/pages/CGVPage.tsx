import { useDocumentMeta } from "../lib/useDocumentMeta";

export default function CGVPage() {
  useDocumentMeta("Conditions générales de vente — LeBonResto");

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-[var(--ink)]">
        Conditions générales de vente
      </h1>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Objet</h2>
        <p className="mt-2 text-[var(--ink-soft)]">
          Les présentes conditions générales de vente régissent d'une part la souscription des
          restaurants partenaires à un abonnement LeBonResto, et d'autre part les commandes de
          plats passées par les clients via la plateforme.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Qui vend quoi</h2>
        <p className="mt-2 text-[var(--ink-soft)]">
          L'abonnement mensuel (formules Visibilité, Commande en ligne, Premium) est vendu par
          LeBonResto au restaurant partenaire. La vente des plats commandés par un client final
          via la plateforme est conclue directement entre ce client et le restaurant partenaire
          concerné : LeBonResto agit uniquement comme prestataire technique (mise à disposition
          du site, prise de commande, traitement du paiement) et n'est pas partie au contrat de
          vente des plats.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Prix et paiement</h2>
        <p className="mt-2 text-[var(--ink-soft)]">
          Les abonnements sont facturés mensuellement, sans engagement de durée minimale, et
          résiliables à tout moment. Les commandes clients sont réglées en ligne par carte
          bancaire via un prestataire de paiement sécurisé (Stripe) ; LeBonResto ne stocke
          aucune donnée de carte bancaire.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Droit de rétractation</h2>
        <p className="mt-2 text-[var(--ink-soft)]">
          Conformément à l'article L221-28 3° du Code de la consommation, le droit de
          rétractation ne s'applique pas aux commandes de repas préparés et destinés à un
          retrait rapide sur place.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Réclamations</h2>
        <p className="mt-2 text-[var(--ink-soft)]">
          Toute réclamation portant sur une commande (qualité, conformité, retard) doit être
          adressée directement au restaurant partenaire concerné. Toute réclamation portant sur
          l'abonnement ou le fonctionnement de la plateforme peut être adressée à{" "}
          <a href="mailto:contact@lebonresto.fr" className="underline">contact@lebonresto.fr</a>.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Responsabilité</h2>
        <p className="mt-2 text-[var(--ink-soft)]">
          LeBonResto n'est pas responsable de la préparation, de la qualité, de la composition
          ou de la conformité des plats commandés, qui relèvent de la seule responsabilité du
          restaurant partenaire qui les prépare et les sert.
        </p>
      </section>
    </div>
  );
}
