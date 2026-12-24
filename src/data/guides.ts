export type Guide = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "manger-africain-lyon",
    title: "Manger africain à Lyon : le guide pour découvrir les meilleures saveurs",
    description:
      "Ivoirien, sénégalais, togolais, camerounais... un tour d'horizon de la cuisine africaine à Lyon, et comment la commander en click & collect.",
    intro:
      "Lyon compte une scène culinaire africaine de plus en plus riche, portée par des restaurateurs passionnés qui font souvent tout eux-mêmes : la cuisine, le service, et la gestion de leur établissement.",
    sections: [
      {
        heading: "Une scène culinaire en pleine croissance",
        body: "Entre la Guillotière, Lyon 3e et Lyon 8e, de plus en plus d'adresses servent une cuisine ivoirienne, sénégalaise, togolaise ou camerounaise, souvent familiale et préparée à la commande. C'est une offre à part entière dans le paysage gastronomique lyonnais, encore trop peu visible en dehors du bouche-à-oreille.",
      },
      {
        heading: "Les plats à connaître",
        body: "Attiéké (semoule de manioc) et alloco (banane plantain frite) côté Côte d'Ivoire, thiéboudienne (riz au poisson) côté Sénégal, foutou et sauce graine, ou encore le mafé (sauce à l'arachide) : autant de plats qui changent du menu classique, généralement copieux et pensés pour être transportés et dégustés chauds.",
      },
      {
        heading: "Où les trouver aujourd'hui",
        body: "Le bouche-à-oreille et les groupes communautaires restent le meilleur moyen de découvrir ces adresses à Lyon, beaucoup n'ayant pas encore de présence en ligne organisée.",
      },
      {
        heading: "Ce qu'on prépare avec LeBonResto",
        body: "LeBonResto travaille à référencer ces restaurants en click & collect, à prix fixe et sans commission, pour qu'ils gagnent en visibilité sans perdre une part de chaque vente. Les premières fiches restaurants africains arrivent prochainement sur la plateforme.",
      },
    ],
  },
  {
    slug: "dejeuner-rapide-part-dieu",
    title: "Déjeuner rapide à la Part-Dieu : manger bien sans faire la queue",
    description:
      "30 minutes de pause déjeuner à la Part-Dieu ? Voici comment manger un vrai repas sans la queue ni les frais de livraison, grâce au click & collect.",
    intro:
      "Entre les files d'attente aux heures de pointe et les frais de livraison qui s'accumulent, le déjeuner de bureau à la Part-Dieu est souvent plus stressant qu'il ne devrait l'être.",
    sections: [
      {
        heading: "Le problème du déjeuner de bureau",
        body: "Avec une pause souvent limitée à 30-45 minutes, perdre 15 minutes en file d'attente, ou payer plusieurs euros de frais pour une livraison qui arrive après la fin de la pause, n'a pas de sens pour qui travaille près de la Part-Dieu.",
      },
      {
        heading: "Le click & collect, une vraie alternative",
        body: "Le principe est simple : on commande et on paie en ligne à l'avance, le restaurant prépare le plat pour une heure précise, et on vient le récupérer directement, sans attendre sur place ni payer de frais de livraison.",
      },
      {
        heading: "Comment ça marche avec LeBonResto",
        body: "Sur lebonresto.fr, chaque fiche restaurant affiche un temps de retrait estimé. Vous commandez depuis votre bureau, vous payez en ligne, et vous passez chercher votre plat prêt à l'heure indiquée — sans file d'attente, et sans qu'une plateforme ne prenne une commission sur la vente du restaurant.",
      },
    ],
  },
];
