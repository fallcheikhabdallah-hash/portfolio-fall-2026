/*
  Tout le contenu du portfolio est ici.
  Modifie les textes, ajoute tes projets, puis recharge la page : rien d'autre à toucher.
*/
window.PORTFOLIO = {
  // Prénom, deuxième prénom, nom : un mot par ligne dans le grand titre.
  name: ["Cheikh", "Abdallah", "Fall"],
  role: "Référent digital",
  intro:
    "Je conçois des identités visuelles, des contenus et des sites web qui rendent votre présence en ligne claire et reconnaissable.",

  sections: {
    about: { eyebrow: { num: "01", label: "À propos de moi" }, title: "Le digital au service de votre image." },
    skills: { eyebrow: { num: "02", label: "Compétences et savoir-faire" }, title: "Ce que je fais" },
    tools: {
      title: "Les outils que j'utilise",
      intro: "Création visuelle, montage, développement et organisation : ma boîte à outils."
    },
    projects: {
      eyebrow: { num: "03", label: "Projets réalisés" },
      title: "Projets",
      intro: "Une sélection de réalisations. Clique sur un projet pour voir le détail.",
      swipeHint: "Glisse pour feuilleter les pages",
      swipeHintShort: "Glisse pour feuilleter", // version courte pour les petits écrans
      extraCategories: ["Communication"], // filtres affichés même sans projet (les autres viennent des projets)
      emptyCategory: "De nouveaux projets arrivent bientôt dans cette catégorie.",
      playLabel: "Lire la vidéo",
      tapHint: "Touche la page du centre pour tout voir"
    },
    timeline: { title: "Parcours" },
    footer: {
      labelNav: "Navigation",
      tagline1: "Un digital clair,",
      tagline2: "créatif et humain."
    },
    contact: {
      eyebrow: { num: "04", label: "Contact" },
      title: "Un projet à lancer ?",
      text: "Parlons de votre idée. Je réponds avec une proposition claire.",
      labelSocial: "Réseaux",
      labelCoords: "Coordonnées"
    }
  },

  // Photo du centre de l'accueil. Vide ("") pour reprendre la photo de la section à propos.
  heroPhoto: "assets/photo-illustration.png",

  // Photo de la section à propos. Si assets/photo-costume.png existe, elle est utilisée,
  // sinon assets/photo.png.
  aboutPhoto: "assets/photo-costume.png",
  aboutPhotoFallback: "assets/photo.png",

  about: [
    "Le digital est pour moi un terrain d'expression où les idées rencontrent les possibilités. Ce qui me passionne : comprendre comment une idée devient un projet, comment une marque trouve sa voix et comment la technologie répond à des besoins réels.",
    "Ma formation en Communication Digitale à l'Institut Africain de Management, complétée par mon parcours de Référent Digital à la Sonatel Academy (Promotion 7), m'a donné une vision ouverte du numérique. J'associe communication, marketing, créativité et innovation, avec le souci de la cohérence entre les idées, les usages et les objectifs.",
    "Chaque collaboration est pour moi un espace d'apprentissage et de création de valeur. Mon ambition : contribuer à un écosystème digital plus créatif, plus intelligent et tourné vers les besoins de demain.",
    "Cheikh Abdallah Fall. Un esprit curieux, une vision ouverte et une passion pour tout ce que le digital permet d'imaginer et de construire."
  ],
  facts: [
    { label: "Rôle", value: "Référent digital" },
    { label: "Formation", value: "Communication Digitale, Institut Africain de Management" },
    { label: "Parcours", value: "Référent Digital, Sonatel Academy (Promotion 7)" }
  ],

  // Bande qui défile sous l'accueil.
  marquee: [
    "Stratégie digitale",
    "Réseaux sociaux",
    "Identité visuelle",
    "Création de contenu",
    "Sites web",
    "Outils d'IA"
  ],

  // Bande d'outils. abbr = 2 lettres affichées tant qu'il n'y a pas de logo.
  // icon = chemin du logo (ex. "assets/tools/photoshop.svg"). Laisse "" pour garder le badge.
  // Supprime les outils que tu n'utilises pas.
  tools: [
    { name: "Photoshop", abbr: "Ps", category: "Pack Adobe", icon: "assets/tools/photoshop.png" },
    { name: "Illustrator", abbr: "Ai", category: "Pack Adobe", icon: "assets/tools/illustrator.png" },
    { name: "After Effects", abbr: "Ae", category: "Pack Adobe", icon: "assets/tools/after-effects.png" },
    { name: "Premiere Pro", abbr: "Pr", category: "Pack Adobe", icon: "assets/tools/premiere-pro.png" },
    { name: "InDesign", abbr: "Id", category: "Pack Adobe", icon: "assets/tools/indesign.png" },
    { name: "Figma", abbr: "Fi", category: "Design UI / UX", icon: "assets/tools/figma.png" },
    { name: "Cursor", abbr: "Cu", category: "Vibe coding", icon: "assets/tools/cursor.png" },
    { name: "VS Code", abbr: "VS", category: "Vibe coding", icon: "assets/tools/vs-code.png" },
    { name: "Claude", abbr: "Cl", category: "Vibe coding", icon: "assets/tools/claude.png" },
    { name: "Notion", abbr: "No", category: "Gestion de projet", icon: "assets/tools/notion.png" },
    { name: "Trello", abbr: "Tr", category: "Gestion de projet", icon: "assets/tools/trello.png" },
    { name: "Jira", abbr: "Ji", category: "Gestion de projet", icon: "assets/tools/jira.png" },
    { name: "WordPress", abbr: "Wp", category: "CMS et web", icon: "assets/tools/wordpress.png" },
    { name: "Filmora", abbr: "Fm", category: "Montage vidéo", icon: "assets/tools/filmora.png" }
  ],

  skills: [
    {
      group: "Communication digitale",
      items: [
        "Stratégie de contenu",
        "Gestion des réseaux sociaux",
        "Calendrier éditorial",
        "Veille et analyse"
      ]
    },
    {
      group: "Création visuelle",
      items: [
        "Identité visuelle et logo",
        "Carrousels et visuels pour les réseaux",
        "Charte graphique",
        "Retouche photo"
      ]
    },
    {
      group: "Web et outils",
      items: [
        "Sites vitrines et portfolios",
        "Boutiques en ligne",
        "Outils d'IA pour gagner du temps",
        "Bases du référencement"
      ]
    }
  ],

  /*
    Projets. Un projet marqué draft: true affiche le badge « Exemple ».
    palette = [couleur claire, couleur secondaire, fond foncé] utilisée tant qu'il n'y a pas d'image.
    gallery = images dans assets/projets/ : pages d'un PDF (page 1 = carte centrale ; clic = feuilletage page par page, flèches, glisser du doigt).
    cover = image 16:9 facultative pour la carte du projet (sinon la 1re page de la galerie).
    video = fichier .mp4 lu directement dans la fenêtre du projet (avec cover comme image de départ).
    pageRatio = hauteur ÷ largeur des pages de la galerie (par défaut 0.5625 = paysage 16:9 ; 1.25 = portrait 4:5, ex. posts Instagram).
    pages = [{ label, url }] jusqu'à 5 pages du site montrées en aperçu en direct dans l'éventail.
    image = chemin d'une image dans assets/ (ex. "assets/projet-1.jpg").
  */
  projects: [
    {
      title: "Logo des 50 ans de SEDIMA",
      category: "Identité visuelle",
      year: "",
      summary:
        "Logo anniversaire et charte graphique pour les 50 ans de SEDIMA SA : un chiffre 50 qui reprend les codes du logo officiel, avec bandes diagonales jaune, verte et grise, un point rouge et les dates 1976 – 2026.",
      role: "Création du logo et de la charte graphique",
      deliverables: ["Logo des 50 ans", "Déclinaisons du logo", "Charte graphique", "Mises en situation"],
      palette: ["#E0352B", "#F7B500", "#111111"],
      image: "",
      gallery: [
        "assets/projets/sedima-50-ans/page-01.jpg",
        "assets/projets/sedima-50-ans/page-02.jpg",
        "assets/projets/sedima-50-ans/page-03.jpg",
        "assets/projets/sedima-50-ans/page-04.jpg",
        "assets/projets/sedima-50-ans/page-05.jpg",
        "assets/projets/sedima-50-ans/page-06.jpg",
        "assets/projets/sedima-50-ans/page-07.jpg",
        "assets/projets/sedima-50-ans/page-08.jpg"
      ],
      link: ""
    },
    {
      title: "Social média rebrand, ASCE La Linguère",
      category: "Réseaux sociaux",
      year: "2026",
      summary:
        "Refonte de l'image du club ASCE La Linguère de Saint-Louis sur les réseaux sociaux pour la saison 2026-2027 : nouvelle grille Instagram bleue et or inspirée du pont Faidherbe, avec des visuels jour de match, onze de départ, but, remplacements et fin du match.",
      role: "Direction artistique et création des visuels réseaux sociaux",
      deliverables: ["Page de garde", "Jour de match", "Onze de départ", "But", "Remplacements", "Fin du match", "Mise en situation Instagram"],
      palette: ["#FFFFFF", "#BCD6F3", "#DCE9F8"],
      image: "",
      cover: "assets/projets/linguere-rebrand/cover.jpg",
      pageRatio: 1.25,
      gallery: [
        "assets/projets/linguere-rebrand/page-01.jpg",
        "assets/projets/linguere-rebrand/page-02.jpg",
        "assets/projets/linguere-rebrand/page-03.jpg",
        "assets/projets/linguere-rebrand/page-04.jpg",
        "assets/projets/linguere-rebrand/page-05.jpg",
        "assets/projets/linguere-rebrand/page-06.jpg",
        "assets/projets/linguere-rebrand/page-07.jpg"
      ],
      link: ""
    },
    {
      title: "SenCar+",
      category: "Site web",
      year: "",
      summary:
        "Plateforme de location de voitures au Sénégal : recherche par lieu, date et type de véhicule, catégories (4x4 et SUV, prestige, économique, minibus), tarifs en FCFA et paiement mobile.",
      role: "Conception et développement du site",
      deliverables: ["Site web", "Recherche de véhicules", "Catalogue par catégorie", "Mise en ligne"],
      palette: ["#E9C46A", "#7A5C14", "#0D0D0D"],
      image: "",
      logo: "assets/projets/sencar-logo.svg", // logo affiché sur la carte du projet
      pageRatio: 0.525, // captures d'écran du site (largeur 1800 px)
      gallery: [
        "assets/projets/sencar/page-01.jpg", // Accueil
        "assets/projets/sencar/page-02.jpg", // Flotte
        "assets/projets/sencar/page-03.jpg", // Services
        "assets/projets/sencar/page-04.jpg", // À propos
        "assets/projets/sencar/page-05.jpg"  // Contact
      ],
      // galleryLinks : adresse de la vraie page pour chaque capture, dans le même ordre (un clic sur la carte du centre l'ouvre)
      galleryLinks: [
        "https://sen-car.vercel.app/",
        "https://sen-car.vercel.app/flotte",
        "https://sen-car.vercel.app/services",
        "https://sen-car.vercel.app/a-propos",
        "https://sen-car.vercel.app/contact"
      ],
      link: "https://sen-car.vercel.app"
    },
    {
      title: "Charte graphique SenCar+",
      category: "Identité visuelle",
      year: "",
      summary:
        "Charte graphique complète de SenCar+, plateforme de location de voitures au Sénégal : présentation de la marque (à propos, mission, vision, valeurs), règles d'usage du logo (construction, zone de respiration, tailles, déclinaisons, interdits), colorimétrie, typographie (Mokoto, Montserrat, Poppins), imagerie, iconographie, pattern, déclinaisons pour les réseaux sociaux, papier à en-tête et mises en situation (enseignes, affichage, goodies, publications).",
      role: "Création de la charte graphique et du guide d'utilisation de la marque",
      deliverables: ["Charte graphique", "Présentation de la marque", "Règles d'usage du logo", "Colorimétrie", "Typographie", "Imagerie et iconographie", "Pattern", "Papeterie", "Mockups"],
      palette: ["#FAB519", "#F57C00", "#000000"],
      image: "",
      cover: "assets/projets/sencar-charte/page-01.jpg",
      gallery: [
        "assets/projets/sencar-charte/page-01.jpg", // Page de garde
        "assets/projets/sencar-charte/page-02.jpg", // Introduction
        "assets/projets/sencar-charte/page-03.jpg", // Sommaire
        "assets/projets/sencar-charte/page-04.jpg", // Section : La marque
        "assets/projets/sencar-charte/page-05.jpg", // À propos
        "assets/projets/sencar-charte/page-06.jpg", // Mission et vision
        "assets/projets/sencar-charte/page-07.jpg", // Valeurs
        "assets/projets/sencar-charte/page-08.jpg", // Section : Logo
        "assets/projets/sencar-charte/page-09.jpg", // Construction du logo
        "assets/projets/sencar-charte/page-10.jpg", // Zone de respiration
        "assets/projets/sencar-charte/page-11.jpg", // Taille du logo
        "assets/projets/sencar-charte/page-12.jpg", // Espaces positif et négatif
        "assets/projets/sencar-charte/page-13.jpg", // Déclinaisons
        "assets/projets/sencar-charte/page-14.jpg", // Interdits
        "assets/projets/sencar-charte/page-15.jpg", // Section : Colorimétrie
        "assets/projets/sencar-charte/page-16.jpg", // Couleurs primaires
        "assets/projets/sencar-charte/page-17.jpg", // Couleurs secondaires
        "assets/projets/sencar-charte/page-18.jpg", // Section : Typographie
        "assets/projets/sencar-charte/page-19.jpg", // Police du logo
        "assets/projets/sencar-charte/page-20.jpg", // Police des titres
        "assets/projets/sencar-charte/page-21.jpg", // Police des sous-titres
        "assets/projets/sencar-charte/page-22.jpg", // Section : Imagerie
        "assets/projets/sencar-charte/page-23.jpg", // Imagerie
        "assets/projets/sencar-charte/page-24.jpg", // Section : Iconographie
        "assets/projets/sencar-charte/page-25.jpg", // Iconographie
        "assets/projets/sencar-charte/page-26.jpg", // Section : Pattern
        "assets/projets/sencar-charte/page-27.jpg", // Pattern
        "assets/projets/sencar-charte/page-28.jpg", // Section : Réseaux sociaux
        "assets/projets/sencar-charte/page-29.jpg", // Réseaux sociaux : icône d'application
        "assets/projets/sencar-charte/page-30.jpg", // Réseaux sociaux : site web
        "assets/projets/sencar-charte/page-31.jpg", // Section : Administration
        "assets/projets/sencar-charte/page-32.jpg", // Administration : lettre à en-tête
        "assets/projets/sencar-charte/page-33.jpg", // Section : Mockup
        "assets/projets/sencar-charte/page-34.jpg", // Mockup : logo mural miroir
        "assets/projets/sencar-charte/page-35.jpg", // Mockup : livre
        "assets/projets/sencar-charte/page-36.jpg", // Mockup : logo 3D sur bois
        "assets/projets/sencar-charte/page-37.jpg", // Mockup : mur extérieur
        "assets/projets/sencar-charte/page-38.jpg", // Mockup : salle de réunion et bouteilles
        "assets/projets/sencar-charte/page-39.jpg", // Mockup : abribus
        "assets/projets/sencar-charte/page-40.jpg", // Mockup : clé USB
        "assets/projets/sencar-charte/page-41.jpg", // Mockup : salle vitrée
        "assets/projets/sencar-charte/page-42.jpg", // Mockup : t-shirt
        "assets/projets/sencar-charte/page-43.jpg" // Mockup : publications et application mobile
      ],
      link: ""
    },
    {
      title: "SAMALOGE",
      category: "Identité visuelle",
      year: "",
      summary:
        "Identité visuelle et charte graphique de SAMALOGE (Service d'Accompagnement Moderne pour l'Accès au Logement), plateforme nationale qui facilite l'accès au logement au Sénégal, créées lors d'un hackathon : présentation de la marque, logo et règles d'usage, colorimétrie vert, jaune et rouge, typographie Poppins, imagerie, iconographie, pattern, site web, réseaux sociaux, papeterie et mises en situation (équipements, véhicule, affichage).",
      role: "Participation à un hackathon : création de l'identité visuelle et de la charte graphique, avec le groupe NEOTIC",
      deliverables: ["Logo", "Charte graphique", "Colorimétrie", "Typographie", "Iconographie", "Pattern", "Papeterie", "Site web et réseaux sociaux", "Mockups"],
      palette: ["#09863F", "#F7EC4A", "#E31424"],
      image: "",
      cover: "assets/projets/samaloge/page-01.jpg",
      gallery: [
        "assets/projets/samaloge/page-01.jpg",
        "assets/projets/samaloge/page-02.jpg",
        "assets/projets/samaloge/page-03.jpg",
        "assets/projets/samaloge/page-04.jpg",
        "assets/projets/samaloge/page-05.jpg",
        "assets/projets/samaloge/page-06.jpg",
        "assets/projets/samaloge/page-07.jpg",
        "assets/projets/samaloge/page-08.jpg",
        "assets/projets/samaloge/page-09.jpg",
        "assets/projets/samaloge/page-10.jpg",
        "assets/projets/samaloge/page-11.jpg",
        "assets/projets/samaloge/page-12.jpg",
        "assets/projets/samaloge/page-13.jpg",
        "assets/projets/samaloge/page-14.jpg",
        "assets/projets/samaloge/page-15.jpg",
        "assets/projets/samaloge/page-16.jpg",
        "assets/projets/samaloge/page-17.jpg",
        "assets/projets/samaloge/page-18.jpg",
        "assets/projets/samaloge/page-19.jpg",
        "assets/projets/samaloge/page-20.jpg",
        "assets/projets/samaloge/page-21.jpg",
        "assets/projets/samaloge/page-22.jpg",
        "assets/projets/samaloge/page-23.jpg",
        "assets/projets/samaloge/page-24.jpg",
        "assets/projets/samaloge/page-25.jpg",
        "assets/projets/samaloge/page-26.jpg",
        "assets/projets/samaloge/page-27.jpg",
        "assets/projets/samaloge/page-28.jpg",
        "assets/projets/samaloge/page-29.jpg",
        "assets/projets/samaloge/page-30.jpg",
        "assets/projets/samaloge/page-31.jpg",
        "assets/projets/samaloge/page-32.jpg",
        "assets/projets/samaloge/page-33.jpg",
        "assets/projets/samaloge/page-34.jpg",
        "assets/projets/samaloge/page-35.jpg",
        "assets/projets/samaloge/page-36.jpg",
        "assets/projets/samaloge/page-37.jpg",
        "assets/projets/samaloge/page-38.jpg",
        "assets/projets/samaloge/page-39.jpg",
        "assets/projets/samaloge/page-40.jpg",
        "assets/projets/samaloge/page-41.jpg",
        "assets/projets/samaloge/page-42.jpg",
        "assets/projets/samaloge/page-43.jpg",
        "assets/projets/samaloge/page-44.jpg",
        "assets/projets/samaloge/page-45.jpg",
        "assets/projets/samaloge/page-46.jpg",
        "assets/projets/samaloge/page-47.jpg",
        "assets/projets/samaloge/page-48.jpg",
        "assets/projets/samaloge/page-49.jpg",
        "assets/projets/samaloge/page-50.jpg",
        "assets/projets/samaloge/page-51.jpg",
        "assets/projets/samaloge/page-52.jpg",
        "assets/projets/samaloge/page-53.jpg"
      ],
      link: ""
    },
    {
      title: "Animation du logo des 50 ans de SEDIMA",
      category: "Motion design",
      year: "2026",
      summary:
        "Animation de dix secondes du logo des 50 ans de SEDIMA : les formes se construisent une à une, puis le « 50 », « ANS » et les dates 1976 · 2026 apparaissent.",
      role: "Animation du logo (motion design)",
      deliverables: ["Animation du logo", "Vidéo de 10 secondes", "Format Full HD 16:9"],
      palette: ["#FFFFFF", "#E0352B", "#111111"],
      image: "",
      cover: "assets/projets/sedima-motion/poster.jpg", // image affichée sur la carte et avant la lecture
      video: "assets/projets/sedima-motion/sedima-50-ans.mp4", // un projet vidéo : lecture directe dans la fenêtre
      link: ""
    },
    {
      title: "Visuels Mu'in Digital Consulting",
      category: "Réseaux sociaux",
      year: "2026",
      summary:
        "Création des visuels de communication de Mu'in Digital Consulting, entreprise sénégalaise de conseil et de développement numérique : carrousels, affiches et visuels pour Instagram et LinkedIn, ainsi que des objets de marque (polos, mug, gourdes), en bleu nuit et or. Le premier ensemble présente la marque, ses services (développement web, applications, intelligence artificielle, cybersécurité) et un appel à nous contacter.",
      role: "Community manager : création des visuels et gestion de la communication digitale",
      deliverables: ["Carrousels", "Affiches et visuels", "Objets de marque", "Page de garde", "Présentation des services", "Appel à l'action"],
      palette: ["#C8991A", "#E9EAF2", "#16226B"],
      image: "",
      logo: "assets/projets/muin-logo.png", // logo sur fond blanc affiché sur la carte
      cover: "assets/projets/mun-carrousel/cover.jpg",
      pageRatio: 1.25,
      gallery: [
        "assets/projets/mun-carrousel/page-01.jpg",
        "assets/projets/mun-carrousel/page-02.jpg",
        "assets/projets/mun-carrousel/page-03.jpg",
        "assets/projets/mun-carrousel/page-04.jpg",
        "assets/projets/mun-carrousel/page-05.jpg",
        "assets/projets/mun-carrousel/page-06.jpg",
        "assets/projets/mun-carrousel/page-07.jpg", // affiche : L'IA, un levier pour votre croissance
        "assets/projets/mun-carrousel/page-08.jpg", // affiche : L'innovation nous pousse à nous dépasser
        "assets/projets/mun-carrousel/page-09.jpg", // affiche : Octobre Rose
        "assets/projets/mun-carrousel/page-10.jpg", // affiche : Et si vos données étaient en danger ?
        "assets/projets/mun-carrousel/page-11.jpg", // objet de marque : mug
        "assets/projets/mun-carrousel/page-12.jpg", // objet de marque : polo bleu
        "assets/projets/mun-carrousel/page-13.jpg", // objet de marque : polo blanc
        "assets/projets/mun-carrousel/page-14.jpg"  // objet de marque : gourdes
      ],
      link: ""
    },
    {
      title: "Social média rebranding, AJEL de Rufisque",
      category: "Réseaux sociaux",
      year: "2026",
      summary:
        "Refonte de l'image du club AJEL de Rufisque sur les réseaux sociaux pour la saison 2026-2027 : une identité rouge et blanche qui s'appuie sur les motifs du blason, avec des visuels jour de match, onze de départ, but, remplacements et fin du match.",
      role: "Direction artistique et création des visuels réseaux sociaux",
      deliverables: ["Page de garde", "Jour de match", "Onze de départ", "Type XI", "But", "Remplacements", "Fin du match"],
      palette: ["#C8312B", "#F4E9E4", "#7A1410"],
      image: "",
      cover: "assets/projets/ajel-rebrand/cover.jpg",
      pageRatio: 1.25,
      gallery: [
        "assets/projets/ajel-rebrand/page-01.jpg",
        "assets/projets/ajel-rebrand/page-02.jpg",
        "assets/projets/ajel-rebrand/page-03.jpg",
        "assets/projets/ajel-rebrand/page-04.jpg",
        "assets/projets/ajel-rebrand/page-05.jpg",
        "assets/projets/ajel-rebrand/page-06.jpg",
        "assets/projets/ajel-rebrand/page-07.jpg"
      ],
      link: ""
    },
    {
      title: "Salihu Parfumerie",
      category: "Site web",
      year: "",
      summary:
        "Boutique en ligne de parfums et de senteurs : extraits, huiles de parfum pures et attars, panier, favoris, commande express par WhatsApp et paiement mobile.",
      role: "Conception et développement de la boutique",
      deliverables: ["Boutique en ligne", "Panier et favoris", "Commande WhatsApp", "Mise en ligne"],
      palette: ["#C9A24A", "#5E3F0E", "#0B0B0B"],
      image: "",
      logo: "assets/projets/salihu-logo.png", // logo affiché sur la carte du projet
      pageRatio: 0.502, // captures d'écran du site (largeur 1800 px)
      gallery: [
        "assets/projets/salihu/page-01.jpg", // Accueil
        "assets/projets/salihu/page-02.jpg", // Boutique
        "assets/projets/salihu/page-03.jpg", // Notre maison
        "assets/projets/salihu/page-04.jpg"  // Contact
      ],
      // un clic sur la carte du centre ouvre la vraie page du site
      galleryLinks: [
        "https://luxe-parfums-mcpp.vercel.app/index.html",
        "https://luxe-parfums-mcpp.vercel.app/boutique.html",
        "https://luxe-parfums-mcpp.vercel.app/a-propos.html",
        "https://luxe-parfums-mcpp.vercel.app/contact.html"
      ],
      link: "https://luxe-parfums-mcpp.vercel.app"
    }
  ],

  // Parcours : period et place sont facultatifs.
  timeline: [
    {
      period: "",
      title: "Référent digital",
      place: "",
      text: "Pilotage de la présence en ligne : contenus, visuels, sites web et outils numériques."
    },
    {
      period: "",
      title: "Licence en communication digitale",
      place: "",
      text: "Formation à la stratégie de communication, à la création de contenus et aux outils numériques."
    }
  ],

  // Remplace l'adresse par la tienne. Les liens sans url sont masqués.
  contact: {
    email: "fallcheikhabdallah@gmail.com",
    phone: "78 380 05 69",
    phoneIntl: "+221783800569", // format international pour le lien d'appel
    // Réseaux : un lien vide ("") masque le réseau. L'icône est un fichier dans assets/social/
    // (SVG ou PNG avec fond transparent) ; sans fichier, une pastille avec les initiales (abbr).
    // header: true = le réseau apparaît aussi dans l'en-tête (grand écran). Dans le contact, tous sont affichés en icônes.
    links: [
      { label: "Instagram", abbr: "IG", header: true, url: "https://www.instagram.com/ablaye_fall00/", icon: "assets/social/instagram.png" },
      { label: "LinkedIn", abbr: "in", header: true, url: "https://www.linkedin.com/in/cheikh-abdallah-fall-a8378a280", icon: "assets/social/linkedin.png" },
      { label: "WhatsApp", abbr: "WA", url: "https://wa.me/221783800569", icon: "assets/social/whatsapp.png" }
    ]
  }
};
