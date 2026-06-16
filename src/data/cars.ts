// ⚠️ Fichier GÉNÉRÉ par scripts/build-cars.mjs depuis src/data/_gen/*.json.
// Source unique de vérité du répertoire (36 voitures).
// Pour ajouter / modifier une voiture : éditer le JSON dans _gen puis relancer
//   node scripts/build-cars.mjs
// Les champs `image` et `gallery` sont des espaces réservés. // REMPLACER par photos officielles.
import type { Car } from "./types";

export const cars: Car[] = [
  {
    "slug": "bugatti-type-41-royale",
    "name": "Bugatti Type 41 Royale",
    "shortName": "Type 41 Royale",
    "maker": "Bugatti",
    "country": "France",
    "countryCode": "FR",
    "flag": "🇫🇷",
    "era": "1930s",
    "yearStart": 1927,
    "yearEnd": 1933,
    "years": "1927–1933",
    "built": 6,
    "builtLabel": "6 exemplaires · 3 vendus à l’époque",
    "designer": "Ettore Bugatti",
    "engine": "8 cyl. en ligne 12,7 L",
    "power": "≈ 300 ch",
    "topSpeed": "≈ 160 km/h",
    "transmission": "Manuelle 3 rapports",
    "drivetrain": "Propulsion",
    "value": "Estimée à plus de 10 M$",
    "valueUSDM": 25,
    "rarity": 97,
    "rarityLabel": "6 exemplaires",
    "status": "existe",
    "people": [
      "Ettore Bugatti"
    ],
    "storyType": "design",
    "tags": [
      "pour les rois",
      "démesure",
      "exclusivité"
    ],
    "featured": false,
    "accent": "brass",
    "tagline": "La voiture des rois que les rois n’ont jamais achetée",
    "pullQuote": "Ettore Bugatti a forgé un trône roulant pour des monarques imaginaires, puis a regardé le monde réel refuser de s’y asseoir.",
    "story": "Imaginez le capot. Il n’en finit plus. Sous la tôle interminable sommeille un huit-cylindres de douze litres sept, presque trois cents chevaux pour mouvoir un éléphant de métal poli, et au sommet du radiateur veille un éléphant, justement, sculpté par Rembrandt Bugatti, frère d’Ettore, mort trop tôt. Tout dans la Type 41 Royale est démesure tranquille, comme si la voiture savait déjà qu’aucune mesure humaine ne pourrait jamais la contenir.\n\nEttore Bugatti l’avait rêvée pour les têtes couronnées d’Europe. Rien de moins. On raconte qu’une remarque méprisante d’une aristocrate, comparant ses créations aux automobiles anglaises, aurait piqué l’orgueil du « Patron » jusqu’à l’obsession. Il voulut alors construire l’automobile la plus grande, la plus chère, la plus inatteignable jamais vue : une œuvre digne d’un sacre, où le moindre essieu respirait l’absolu.\n\nMais l’Histoire, elle, ne s’incline devant personne. La Royale naquit à l’aube du krach de 1929, dans un monde où les rois fuyaient et où les fortunes s’effondraient. Six châssis seulement sortirent de Molsheim. Trois, à peine, trouvèrent acquéreur du vivant d’Ettore. Pas un seul monarque ne s’y assit. Le trône roulant resta vide, magnifique et orphelin de sa raison d’être.\n\nEt c’est là, peut-être, que la légende se noue. La Royale n’a jamais servi les rois ; elle les a remplacés. Aujourd’hui, lorsqu’une de ces six merveilles glisse sous les projecteurs d’une vente aux enchères, le silence se fait, religieux. « On ne possède pas une Royale », murmure-t-on entre connaisseurs, « on la garde, le temps d’une vie, avant de la rendre au mythe. »",
    "facts": [
      {
        "year": "1926",
        "label": "Ettore Bugatti conçoit la Royale"
      },
      {
        "year": "1927",
        "label": "Premier châssis achevé à Molsheim"
      },
      {
        "year": "1929",
        "label": "Le krach ruine la clientèle royale"
      },
      {
        "year": "1933",
        "label": "Six exemplaires, trois seulement vendus"
      }
    ],
    "image": "/cars/bugatti-type-41-royale.webp",
    "gallery": [
      "/cars/bugatti-type-41-royale-3.webp",
      "/cars/bugatti-type-41-royale-2.webp",
      "/cars/bugatti-type-41-royale-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "bugatti-type-57sc-atlantic",
      "mercedes-540k-special-roadster",
      "alfa-romeo-8c-2900b"
    ]
  },
  {
    "slug": "ford-v8-model-40-bonnie-clyde",
    "name": "Ford V8 Model 40 « Death Car » de Bonnie & Clyde",
    "shortName": "Bonnie & Clyde Death Car",
    "maker": "Ford",
    "country": "États-Unis",
    "countryCode": "US",
    "flag": "🇺🇸",
    "era": "1930s",
    "yearStart": 1934,
    "yearEnd": 1934,
    "years": "1934",
    "built": 1,
    "builtLabel": "Pièce unique · la berline de l’embuscade",
    "engine": "V8 3,6 L (flathead)",
    "power": "≈ 85 ch",
    "topSpeed": "≈ 130 km/h",
    "drivetrain": "Propulsion",
    "value": "Inestimable · exposée au Whiskey Pete’s",
    "valueUSDM": null,
    "rarity": 90,
    "rarityLabel": "Pièce unique",
    "status": "existe",
    "people": [
      "Bonnie Parker",
      "Clyde Barrow"
    ],
    "storyType": "tragédie",
    "tags": [
      "hors-la-loi",
      "120 impacts de balles",
      "1934"
    ],
    "featured": false,
    "accent": "oxblood",
    "tagline": "La berline criblée qui transporta deux amants vers la mort",
    "pullQuote": "Cent vingt balles ont traversé sa tôle en quelques secondes, et chacune raconte encore l’instant exact où la légende s’est figée dans l’acier.",
    "story": "Une route de gravier dans la paroisse de Bienville, en Louisiane, à l’aube du 23 mai 1934. La poussière retombe à peine que six fusils crachent leur fureur sur une berline beige volée quelques semaines plus tôt à Topeka. En moins de deux minutes, près de cent vingt projectiles déchirent la carrosserie, font voler les vitres, transpercent les portières. À l’intérieur, Bonnie Parker et Clyde Barrow s’effondrent l’un contre l’autre, foudroyés au sommet de leur légende. Le silence qui suit a le goût du métal chaud et de la fin d’une époque.\n\nCe n’était pourtant qu’une Ford, une Model 40 de série, l’automobile la plus ordinaire d’Amérique. Mais sous son capot battait le cœur que Clyde adorait par-dessus tout : le V8 « flathead » de 3,6 litres, quatre-vingt-cinq chevaux capables de pousser la berline à près de cent trente kilomètres à l’heure. Assez pour semer les shérifs de comté et leurs six cylindres essoufflés. Le hors-la-loi avait même écrit à Henry Ford pour le remercier de ce moteur « formidable ». L’ironie est totale : la machine qui les fit fuir si longtemps devint leur cercueil d’acier.\n\nOn aurait pu la réparer, la repeindre, l’oublier. On choisit de la garder telle quelle, figée dans sa violence, chaque impact préservé comme une cicatrice sacrée. La voiture la plus tristement célèbre du continent passa de main en main, de foire en attraction, traînant derrière elle l’odeur du mythe.\n\nAujourd’hui, elle repose sous les néons du Whiskey Pete’s, à Primm, au Nevada. Les curieux glissent un doigt près des trous béants, retiennent leur souffle. La tôle ne ment pas : ici, deux amants ont cessé d’être des fugitifs pour devenir, à jamais, des fantômes.",
    "facts": [
      {
        "year": "1934",
        "label": "Berline volée à Topeka, Kansas"
      },
      {
        "year": "1934",
        "label": "Embuscade mortelle en Louisiane, 23 mai"
      },
      {
        "year": "1934",
        "label": "Près de 120 impacts conservés intacts"
      },
      {
        "year": "1988",
        "label": "Exposée au Whiskey Pete’s, Nevada"
      }
    ],
    "image": "/cars/ford-v8-model-40-bonnie-clyde.webp",
    "gallery": [
      "/cars/ford-v8-model-40-bonnie-clyde-3.webp",
      "/cars/ford-v8-model-40-bonnie-clyde-2.webp",
      "/cars/ford-v8-model-40-bonnie-clyde-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "porsche-550-spyder-james-dean",
      "lincoln-continental-ss-100-x-jfk",
      "bugatti-type-41-royale"
    ]
  },
  {
    "slug": "rolls-royce-round-door-jonckheere",
    "name": "Rolls-Royce Phantom I « Round Door » Jonckheere",
    "shortName": "Round Door Jonckheere",
    "maker": "Rolls-Royce",
    "country": "Royaume-Uni / Belgique",
    "countryCode": "GB",
    "flag": "🇬🇧",
    "era": "1930s",
    "yearStart": 1934,
    "yearEnd": 1935,
    "years": "1934",
    "built": 1,
    "builtLabel": "Pièce unique (carrosserie Jonckheere)",
    "carrossier": "Jonckheere",
    "engine": "6 cyl. en ligne 7,7 L",
    "power": "≈ 100 ch",
    "topSpeed": "≈ 130 km/h",
    "drivetrain": "Propulsion",
    "value": "Inestimable · lauréate de Pebble Beach",
    "valueUSDM": null,
    "rarity": 93,
    "rarityLabel": "Pièce unique",
    "status": "existe",
    "people": [],
    "storyType": "mystère",
    "tags": [
      "portes rondes",
      "énigme",
      "Pebble Beach"
    ],
    "featured": false,
    "accent": "steel",
    "tagline": "L'énigme aux portes rondes que personne n'a jamais réclamée",
    "pullQuote": "Une carrosserie de rêve posée sur un châssis princier, et au volant de cette beauté noire, un fantôme dont on n'a jamais su le nom.",
    "story": "Imaginez une berline noire surgie d'un songe Art déco, glissant dans la lumière oblique d'un matin des Flandres. Deux portes immenses, parfaitement circulaires, s'ouvrent comme les hublots d'un paquebot transatlantique. À l'arrière, un aileron de tôle effilé monte vers le ciel, emprunté aux aérodromes plus qu'aux routes. Rien, sur cette voiture, ne ressemble à ce qui roule en 1934. Tout y respire l'audace d'un siècle qui croit encore à l'avenir.\n\nSous cette robe sculpturale bat pourtant le cœur le plus respectable du monde : un châssis Rolls-Royce Phantom I, son six cylindres en ligne de 7,7 litres, sa centaine de chevaux soyeux, sa propulsion impériale. Le maître belge Jonckheere s'empare de cette base aristocratique et la défigure de génie, dans son atelier de Roulers. Une seule fut bâtie. Une seule subsiste. Et c'est là que l'histoire se fissure : qui a commandé pareille folie ? Le carnet de commandes reste muet. Aucun nom, aucune signature, aucun aristocrate pour réclamer son chef-d'œuvre. La « Round Door » naît orpheline.\n\nPuis elle s'évanouit. Pendant des décennies, la voiture-énigme erre de main en main, traverse l'Atlantique, et finit oubliée dans un coin des États-Unis, peinture écaillée, chrome terni, splendeur en déshérence. « Une belle endormie qu'on croyait morte », dira l'un de ceux qui la retrouvent.\n\nDes mains patientes la ressuscitent, tôle après tôle, jusqu'à la mener, triomphante, sur la pelouse sacrée de Pebble Beach, où elle remporte les honneurs. Aujourd'hui restaurée, adulée, photographiée mille fois, elle garde pourtant son ultime secret. On connaît chaque rivet de ses portes rondes. On ignore toujours pour qui ce songe fut rêvé.",
    "facts": [
      {
        "year": "1934",
        "label": "Jonckheere recarrosse un Phantom I unique"
      },
      {
        "year": "1935",
        "label": "Commanditaire jamais identifié avec certitude"
      },
      {
        "year": "1950",
        "label": "Disparition puis errance aux États-Unis"
      },
      {
        "year": "1990",
        "label": "Retrouvée à l'abandon, puis restaurée"
      },
      {
        "year": "2001",
        "label": "Lauréate du concours de Pebble Beach"
      }
    ],
    "image": "/cars/rolls-royce-round-door-jonckheere.webp",
    "gallery": [
      "/cars/rolls-royce-round-door-jonckheere-3.webp",
      "/cars/rolls-royce-round-door-jonckheere-2.webp",
      "/cars/rolls-royce-round-door-jonckheere-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "la-voiture-noire",
      "bugatti-type-41-royale",
      "ford-v8-model-40-bonnie-clyde"
    ]
  },
  {
    "slug": "duesenberg-sj-mormon-meteor",
    "name": "Duesenberg SJ « Mormon Meteor »",
    "shortName": "Mormon Meteor",
    "maker": "Duesenberg",
    "country": "États-Unis",
    "countryCode": "US",
    "flag": "🇺🇸",
    "era": "1930s",
    "yearStart": 1935,
    "yearEnd": 1935,
    "years": "1935",
    "built": 1,
    "builtLabel": "Special unique (Ab Jenkins)",
    "engine": "8 cyl. à compresseur (puis V12 aviation Curtiss)",
    "power": "≈ 400 ch+",
    "topSpeed": "≈ 217 km/h de moyenne sur 24 h",
    "drivetrain": "Propulsion",
    "value": "Inestimable · pièce d’histoire",
    "valueUSDM": null,
    "rarity": 92,
    "rarityLabel": "Pièce unique",
    "status": "existe",
    "people": [
      "Ab Jenkins"
    ],
    "storyType": "course",
    "tags": [
      "Bonneville",
      "records d’endurance",
      "salines"
    ],
    "featured": false,
    "accent": "cream",
    "tagline": "Le bolide crème qui a dévoré le sel et le temps",
    "pullQuote": "Vingt-quatre heures durant, un seul homme et une seule machine ont tourné en rond sur le sel, plus vite que la nuit elle-même.",
    "story": "Avant l’aube, la plaine de Bonneville n’est qu’un drap de sel tendu jusqu’à l’horizon, si blanc qu’il avale la lumière des phares. Au centre de ce néant minéral, une silhouette crème vibre déjà : le « Mormon Meteor », long, bas, scandaleusement élégant, prêt à courir non pas contre un rival, mais contre le cadran d’une horloge. Derrière le volant, un seul homme. Ab Jenkins ne cherche pas la pointe d’un instant ; il cherche l’impossible — tenir.\n\nDuesenberg, déjà la marque la plus arrogante d’Amérique, a livré ici son chef-d’œuvre secret : un Special unique, taillé pour un seul destin. Sous le capot d’abord, le huit cylindres à compresseur hurle ses quatre cents chevaux ; plus tard, sur le Meteor III, on y greffera un cœur encore plus monstrueux, un V12 d’aviation Curtiss arraché au ciel pour mordre la terre. Chaque ligne de carrosserie, chaque rivet, n’existe que pour une chose : ne jamais ralentir.\n\nEt il ne ralentit pas. Tour après tour, heure après heure, Jenkins trace son cercle sur les salines, seul avec le grondement, la fatigue et l’éblouissement. Vingt-quatre heures plus tard, la moyenne tombe comme un verdict : près de deux cent dix-sept kilomètres-heure, maintenus une journée entière. Pas un sprint — un marathon mené au galop.\n\nQuand le moteur se tait enfin, le silence du désert reprend ses droits, mais quelque chose a changé. L’Amérique vient de prouver qu’elle pouvait être à la fois somptueuse et indomptable. Le « Mormon Meteor » existe toujours, immobile désormais, sa robe crème intacte — relique d’un âge d’or où la vitesse était une affaire de panache, et où un homme seul pouvait, sur du sel, écrire son nom dans l’histoire.",
    "facts": [
      {
        "year": "1935",
        "label": "Construction du Special pour Ab Jenkins"
      },
      {
        "year": "1935",
        "label": "Records d’endurance sur 24 heures à Bonneville"
      },
      {
        "year": "1936",
        "label": "Greffe d’un V12 aviation Curtiss"
      },
      {
        "year": "Aujourd’hui",
        "label": "Conservé intact, pièce d’histoire"
      }
    ],
    "image": "/cars/duesenberg-sj-mormon-meteor.webp",
    "gallery": [
      "/cars/duesenberg-sj-mormon-meteor-3.webp",
      "/cars/duesenberg-sj-mormon-meteor-2.webp",
      "/cars/duesenberg-sj-mormon-meteor-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "duesenberg-ssj",
      "jaguar-d-type",
      "aston-martin-dbr1"
    ]
  },
  {
    "slug": "duesenberg-ssj",
    "name": "Duesenberg SSJ",
    "shortName": "Duesenberg SSJ",
    "maker": "Duesenberg",
    "country": "États-Unis",
    "countryCode": "US",
    "flag": "🇺🇸",
    "era": "1930s",
    "yearStart": 1935,
    "yearEnd": 1935,
    "years": "1935",
    "built": 2,
    "builtLabel": "2 exemplaires (Gary Cooper & Clark Gable)",
    "engine": "8 cyl. en ligne 6,9 L à compresseur",
    "power": "≈ 400 ch",
    "topSpeed": "≈ 225 km/h",
    "transmission": "Manuelle 3 rapports",
    "drivetrain": "Propulsion",
    "value": "22 M$ (2018)",
    "valueUSDM": 22,
    "rarity": 95,
    "rarityLabel": "2 exemplaires",
    "status": "existe",
    "people": [
      "Gary Cooper",
      "Clark Gable"
    ],
    "storyType": "célébrité",
    "tags": [
      "Hollywood",
      "châssis court",
      "record d’avant-guerre"
    ],
    "featured": true,
    "accent": "ocre",
    "tagline": "La bête de Hollywood que seules deux idoles ont domptée",
    "pullQuote": "Pendant que l’Amérique comptait ses sous, deux rois de l’écran lançaient quatre cents chevaux sur les collines, juste parce qu’ils le pouvaient.",
    "story": "Boulevard de Mulholland, à la tombée du jour. Le ciel de Californie vire au cuivre, exactement la teinte que prend le long capot quand le compresseur se met à hurler. Au volant, Gary Cooper roule sans destination, parce qu’une SSJ ne se conduit pas pour aller quelque part : elle se conduit pour rappeler au monde qu’on existe. Derrière lui, quelque part dans la nuit, Clark Gable possède la seule autre du genre. Ils ne sont que deux. Et ils le savent.\n\nNous sommes en 1935, et l’Amérique se relève à peine de la Grande Dépression. Pendant que la nation rationne, Duesenberg taille pour ses deux clients les plus flamboyants un châssis raccourci, nerveux, presque insolent. Sous l’interminable capot, un huit-cylindres en ligne de 6,9 litres gavé par un compresseur centrifuge crache près de quatre cents chevaux — un chiffre obscène pour l’époque, capable de propulser cette sculpture roulante vers les 225 km/h. « Il roule comme une Duesenberg » devient l’expression qui dit, en une phrase, que rien d’autre n’arrive à la cheville.\n\nMais la SSJ n’est pas qu’une machine. C’est l’apogée d’un luxe hollywoodien qui se croyait éternel, le moment précis où l’ingénierie américaine et le glamour du cinéma muet-devenu-parlant fusionnent en un seul objet de désir. Deux exemplaires, deux légendes au volant, aucune erreur possible sur l’identité du conducteur.\n\nLe destin a tenu parole. En 2018, l’une d’elles franchit la barre des 22 millions de dollars — record absolu pour une automobile américaine, record pour une voiture d’avant-guerre. Quatre-vingts ans plus tard, le cuivre du couchant brille encore sur ce capot, et l’on jurerait entendre, au loin, le compresseur qui réclame la route.",
    "facts": [
      {
        "year": "1935",
        "label": "Deux SSJ taillées sur mesure"
      },
      {
        "year": "1935",
        "label": "Livrées à Cooper et Gable"
      },
      {
        "year": "1937",
        "label": "Légende du record d’avant-guerre"
      },
      {
        "year": "2018",
        "label": "Vendue 22 M$, record américain"
      }
    ],
    "image": "/cars/duesenberg-ssj.webp",
    "gallery": [
      "/cars/duesenberg-ssj-3.webp",
      "/cars/duesenberg-ssj-2.webp",
      "/cars/duesenberg-ssj-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "duesenberg-sj-mormon-meteor",
      "cadillac-fleetwood-elvis",
      "jaguar-xkss-steve-mcqueen"
    ]
  },
  {
    "slug": "bugatti-type-57sc-atlantic",
    "name": "Bugatti Type 57SC Atlantic",
    "shortName": "Type 57SC Atlantic",
    "maker": "Bugatti",
    "country": "France",
    "countryCode": "FR",
    "flag": "🇫🇷",
    "era": "1930s",
    "yearStart": 1936,
    "yearEnd": 1938,
    "years": "1936–1938",
    "built": 4,
    "builtLabel": "4 construits · 3 connus aujourd’hui",
    "designer": "Jean Bugatti",
    "carrossier": "Bugatti",
    "engine": "8 cylindres en ligne 3,3 L à compresseur",
    "power": "≈ 200 ch",
    "topSpeed": "≈ 200 km/h",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "Estimée à plus de 40 M$",
    "valueUSDM": 40,
    "rarity": 96,
    "rarityLabel": "4 exemplaires",
    "status": "existe",
    "people": [],
    "storyType": "design",
    "tags": [
      "Art déco",
      "compresseur",
      "arête dorsale rivetée"
    ],
    "featured": false,
    "accent": "brass",
    "tagline": "La déesse rivetée que le siècle ne lâchera jamais",
    "pullQuote": "Quatre fois seulement la main d’un homme a osé river cette arête dorsale, et le monde n’a jamais cessé d’en frissonner.",
    "story": "Imaginez une carrosserie qui semble fendue par un seul geste, refermée à la hâte sur un secret. Au centre du capot, une couture de rivets court comme une colonne vertébrale, du nez jusqu’à la lunette. C’est l’Atlantic, et cette arête dorsale n’est pas un caprice : Jean Bugatti, fils du fondateur, dessine d’abord un alliage de magnésium si volatil qu’on ne peut le souder. Alors il le rive, à la main, et transforme une contrainte d’ingénieur en signature esthétique. La machine respire l’Art déco comme un parfum trop fort.\n\nSous le capot gronde un huit-cylindres en ligne de 3,3 litres gavé par un compresseur, capable de pousser la bête vers les 200 km/h à une époque où la plupart des routes étaient encore poussière. Mais la vitesse n’explique pas le vertige qu’elle provoque. C’est la rareté, brute, presque cruelle : quatre exemplaires seulement quitteront Molsheim entre 1936 et 1938. Quatre. On en connaît trois aujourd’hui.\n\nLe quatrième, lui, a disparu. Vendu, conduit, aimé, puis avalé par le bruit du siècle — la guerre, les frontières, l’oubli. Personne ne l’a jamais retrouvé. Quelque part, peut-être, sous une bâche grise dans une grange que nul n’ouvre plus, une arête de rivets attend encore la lumière.\n\nLes trois survivantes, elles, sont devenues mythes. On murmure que l’Atlantic est « la plus précieuse automobile du monde », estimée à plus de 40 millions de dollars — un chiffre qui dit moins son prix que notre incapacité à la regarder sans trembler. Jean Bugatti mourra jeune, en 1939, au volant d’une autre de ses créations. L’Atlantic, elle, refuse de mourir. Elle nous fixe, lisse et fendue, et semble nous demander : « Lequel d’entre vous saura me retrouver tout entière ? »",
    "facts": [
      {
        "year": "1936",
        "label": "Première Atlantic sort de Molsheim"
      },
      {
        "year": "1938",
        "label": "Quatrième et dernier exemplaire achevé"
      },
      {
        "year": "1939",
        "label": "Mort de Jean Bugatti, son créateur"
      },
      {
        "year": "1940s",
        "label": "Un exemplaire disparaît sans laisser de trace"
      },
      {
        "year": "2010s",
        "label": "Sacrée plus précieuse automobile du monde"
      }
    ],
    "image": "/cars/bugatti-type-57sc-atlantic.webp",
    "gallery": [
      "/cars/bugatti-type-57sc-atlantic-3.webp",
      "/cars/bugatti-type-57sc-atlantic-2.webp",
      "/cars/bugatti-type-57sc-atlantic-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "bugatti-type-41-royale",
      "mercedes-540k-special-roadster",
      "alfa-romeo-8c-2900b"
    ]
  },
  {
    "slug": "mercedes-540k-special-roadster",
    "name": "Mercedes-Benz 540K Special Roadster",
    "shortName": "540K Special Roadster",
    "maker": "Mercedes-Benz",
    "country": "Allemagne",
    "countryCode": "DE",
    "flag": "🇩🇪",
    "era": "1930s",
    "yearStart": 1936,
    "yearEnd": 1939,
    "years": "1936–1939",
    "built": 25,
    "builtLabel": "≈ 25 exemplaires",
    "carrossier": "Sindelfingen",
    "engine": "V8 5,4 L à compresseur Roots",
    "power": "≈ 180 ch",
    "topSpeed": "≈ 170 km/h",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "Record ≈ 10 M$ (8 M£)",
    "valueUSDM": 10,
    "rarity": 88,
    "rarityLabel": "≈ 25 exemplaires",
    "status": "existe",
    "people": [],
    "storyType": "design",
    "tags": [
      "compresseur",
      "grand tourer",
      "années 30"
    ],
    "featured": false,
    "accent": "steel",
    "tagline": "Le fauve d'avant-guerre qui hurle quand on ose",
    "pullQuote": "Effleurez l'accélérateur et elle ronronne; enfoncez-le jusqu'au plancher et le compresseur Roots se met à hurler comme une bête qu'on réveille.",
    "story": "Imaginez une avenue déserte, à l'aube, quelque part entre Stuttgart et l'éternité. La carrosserie de Sindelfingen capte la première lumière du jour, ses ailes interminables coulant comme du métal en fusion vers un arrière effilé. La Mercedes-Benz 540K Special Roadster est immobile, et pourtant tout en elle promet le mouvement. C'est une voiture qui pose une question : oserez-vous?\n\nSous ce long capot sculpté veille un V8 de 5,4 litres, sage tant qu'on le caresse. Mais le 540K cache un secret cruel et magnifique : son compresseur Roots ne s'enclenche qu'au fond de la pédale. On roule, civilisé, presque tendre — puis on enfonce l'accélérateur jusqu'au plancher, et un hurlement métallique déchire l'air. Cent quatre-vingts chevaux se réveillent d'un coup, et la déesse de Sindelfingen bondit vers ses 170 km/h. Ce cri, c'était le luxe absolu des années 30 : la vitesse arrachée au silence des autres.\n\nElle n'était pas faite pour tout le monde. À peine vingt-cinq Special Roadster sortirent des ateliers, façonnés à la main pour une aristocratie qui pouvait s'offrir l'impossible à l'orée d'un monde qui basculait dans la guerre. Chaque exemplaire était une pièce unique, un bijou de tôle martelée par des artisans qui ne savaient pas encore qu'ils sculptaient des survivantes.\n\nAujourd'hui, ces roadsters traversent les salles de vente comme des reliques d'un âge englouti. L'une d'elles s'est arrachée autour de huit millions de livres — un record qui ne dit rien du vrai frisson. Car on n'achète pas une 540K. On achète le droit, une dernière fois, d'enfoncer la pédale et d'entendre le fauve « hurler » avant que le silence ne reprenne tout.",
    "facts": [
      {
        "year": "1936",
        "label": "Présentation de la 540K Special Roadster"
      },
      {
        "year": "1936",
        "label": "Carrosserie sur mesure à Sindelfingen"
      },
      {
        "year": "1939",
        "label": "Fin de production, ≈ 25 exemplaires"
      },
      {
        "year": "2012",
        "label": "Record en vente autour de 8 M£"
      }
    ],
    "image": "/cars/mercedes-540k-special-roadster.webp",
    "gallery": [
      "/cars/mercedes-540k-special-roadster-3.webp",
      "/cars/mercedes-540k-special-roadster-2.webp",
      "/cars/mercedes-540k-special-roadster-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "bugatti-type-41-royale",
      "bugatti-type-57sc-atlantic",
      "alfa-romeo-8c-2900b"
    ]
  },
  {
    "slug": "alfa-romeo-8c-2900b",
    "name": "Alfa Romeo 8C 2900B",
    "shortName": "8C 2900B",
    "maker": "Alfa Romeo",
    "country": "Italie",
    "countryCode": "IT",
    "flag": "🇮🇹",
    "era": "1930s",
    "yearStart": 1937,
    "yearEnd": 1939,
    "years": "1937–1939",
    "built": 30,
    "builtLabel": "≈ 30 routières (Corto & Lungo)",
    "carrossier": "Touring Superleggera",
    "engine": "8 cyl. en ligne 2,9 L à double compresseur",
    "power": "≈ 180 ch",
    "topSpeed": "≈ 185 km/h",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "≈ 14 M$+",
    "valueUSDM": 14,
    "rarity": 89,
    "rarityLabel": "≈ 30 exemplaires",
    "status": "existe",
    "people": [],
    "storyType": "design",
    "tags": [
      "Touring Superleggera",
      "double compresseur",
      "avant-guerre"
    ],
    "featured": false,
    "accent": "oxblood",
    "tagline": "La plus belle robe que l'Europe ait portée avant la nuit",
    "pullQuote": "Elle n'a pas été dessinée, elle a été murmurée : trente carrosseries de Milan, nées juste avant que le monde n'oublie comment respirer.",
    "story": "Milan, fin des années trente. Dans l'atelier de la Carrozzeria Touring, des mains posent une peau d'aluminium battu sur une cage de tubes fins comme des os d'oiseau. On appelle cela « Superleggera » — superlégère — et le mot, pour une fois, ne ment pas. Ce qui prend forme là n'est pas une carrosserie : c'est une respiration retenue, une courbe qui semble fuir vers l'avant avant même qu'on ne mette le contact.\n\nSous cette robe couleur sang de bœuf bat un cœur démesuré : huit cylindres en ligne de 2,9 litres, gavés par deux compresseurs qui sifflent comme une menace polie. Cent quatre-vingts chevaux, près de 185 km/h — des chiffres qui, en 1937, relèvent presque de l'indécence. Mais la 8C 2900B ne se réduit jamais à ses entrailles. Vittorio Jano, l'ingénieur qui l'a pensée, lui a donné la rage des Grand Prix ; Touring lui a donné le port d'une déesse. Les deux ne se contredisent pas. Ils se désirent.\n\nElles ne furent qu'une trentaine, partagées entre châssis « Corto » et « Lungo », court et long, comme deux tempéraments d'une même femme. On les disait — on les dit encore — les plus belles automobiles d'avant-guerre. Puis vint la nuit. Les usines passèrent du sport à la fonte des canons, et la lumière de Milan s'éteignit pour des années.\n\nQuelques-unes ont survécu, cachées, choyées, vénérées. Aujourd'hui, l'une d'elles change de mains pour plus de quatorze millions de dollars. Mais aucun chiffre ne dit l'essentiel : devant elle, on baisse instinctivement la voix. Comme devant une chose trop belle pour avoir traversé un siècle aussi laid.",
    "facts": [
      {
        "year": "1937",
        "label": "Naissance de la 8C 2900B routière"
      },
      {
        "year": "1938",
        "label": "Touring habille les châssis Corto et Lungo"
      },
      {
        "year": "1939",
        "label": "La guerre éteint la production"
      },
      {
        "year": "2018",
        "label": "Une survivante dépasse 14 M$"
      }
    ],
    "image": "/cars/alfa-romeo-8c-2900b.webp",
    "gallery": [
      "/cars/alfa-romeo-8c-2900b-3.webp",
      "/cars/alfa-romeo-8c-2900b-2.webp",
      "/cars/alfa-romeo-8c-2900b-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "bugatti-type-41-royale",
      "bugatti-type-57sc-atlantic",
      "mercedes-540k-special-roadster"
    ]
  },
  {
    "slug": "la-voiture-noire",
    "name": "Bugatti Type 57SC Atlantic « La Voiture Noire »",
    "shortName": "La Voiture Noire",
    "maker": "Bugatti",
    "country": "France",
    "countryCode": "FR",
    "flag": "🇫🇷",
    "era": "1930s",
    "yearStart": 1937,
    "yearEnd": 1937,
    "years": "1937",
    "built": 1,
    "builtLabel": "Pièce unique · châssis 57453",
    "designer": "Jean Bugatti",
    "carrossier": "Bugatti",
    "engine": "8 cyl. en ligne 3,3 L à compresseur",
    "power": "≈ 200 ch",
    "topSpeed": "≈ 200 km/h",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "Estimée à plus de 100 M$ si elle réapparaissait",
    "valueUSDM": 100,
    "rarity": 100,
    "rarityLabel": "Pièce unique disparue",
    "status": "disparue",
    "people": [
      "Jean Bugatti"
    ],
    "storyType": "mystère",
    "tags": [
      "disparue",
      "Seconde Guerre mondiale",
      "Saint-Graal"
    ],
    "featured": true,
    "accent": "steel",
    "tagline": "Le fantôme noir que la guerre a fait disparaître",
    "pullQuote": "Quelque part dort peut-être encore la plus belle voiture jamais conçue, et personne sur terre ne sait où.",
    "story": "Imaginez la lumière d'un atelier d'Alsace, en 1937, glissant sur une carrosserie si noire qu'elle semble boire le jour. Une arête dorsale court du capot au coffre, soudée à la main comme la couture d'un costume de haute taille. Jean Bugatti, le fils prodige, marche autour de sa créature. Cette Type 57SC Atlantic-là, le châssis 57453, il ne la vend pas : il la garde pour lui. C'est sa voiture personnelle, sa signature, son orgueil tenu en laisse.\n\nSous le capot, un huit-cylindres en ligne de 3,3 litres gavé par un compresseur arrache près de 200 chevaux à l'air froid des Vosges. Deux cents kilomètres-heure, à une époque où la route est encore un pari. Mais les chiffres ne disent rien du frisson. L'Atlantic n'est pas une machine : c'est une promesse murmurée, une carrosserie pensée comme une aile, une bête de salon capable de mordre l'horizon. On en construira une poignée. Celle de Jean, on n'en fera jamais d'autre.\n\nPuis la guerre tombe sur l'Europe comme un volet qu'on ferme. L'usine de Molsheim doit se vider, vite, avant l'occupant. On évacue les trésors, on cache, on disperse. La Voiture Noire prend la route une dernière fois, ou peut-être un wagon, ou peut-être rien : nul ne le sait. À partir de ce jour, sa trace s'efface. Plus de photo, plus de châssis, plus d'ombre sur aucun mur.\n\nDepuis, elle hante les collectionneurs comme un amour jamais consommé. On l'estime à plus de cent millions si elle reparaissait. En 2019, Bugatti a baptisé une hypercar en sa mémoire, faute de pouvoir la retrouver. Le « Saint-Graal » de l'automobile dort quelque part, intact ou en cendres, et c'est ce silence-là qui donne la chair de poule.",
    "facts": [
      {
        "year": "1937",
        "label": "Jean Bugatti conçoit sa voiture personnelle"
      },
      {
        "year": "1938",
        "label": "Châssis 57453, joyau de Molsheim"
      },
      {
        "year": "1939",
        "label": "Évacuation de l'usine d'Alsace"
      },
      {
        "year": "1940",
        "label": "Disparition totale, aucune trace depuis"
      },
      {
        "year": "2019",
        "label": "Une hypercar baptisée en son honneur"
      }
    ],
    "image": "/cars/la-voiture-noire.webp",
    "gallery": [
      "/cars/la-voiture-noire-3.webp",
      "/cars/la-voiture-noire-2.webp",
      "/cars/la-voiture-noire-4.webp"
    ],
    "turntable": [
      "/cars/la-voiture-noire-t1.webp",
      "/cars/la-voiture-noire-t2.webp",
      "/cars/la-voiture-noire-t3.webp",
      "/cars/la-voiture-noire-t4.webp",
      "/cars/la-voiture-noire-t5.webp",
      "/cars/la-voiture-noire-t6.webp",
      "/cars/la-voiture-noire-t7.webp"
    ],
    "video360": "/cars/360/la-voiture-noire.mp4",
    "relatedSlugs": [
      "rolls-royce-round-door-jonckheere",
      "bugatti-type-41-royale",
      "bugatti-type-57sc-atlantic"
    ]
  },
  {
    "slug": "cord-812-supercharged",
    "name": "Cord 812 Supercharged",
    "shortName": "Cord 812 S/C",
    "maker": "Cord",
    "country": "États-Unis",
    "countryCode": "US",
    "flag": "🇺🇸",
    "era": "1930s",
    "yearStart": 1937,
    "yearEnd": 1937,
    "years": "1937",
    "built": 688,
    "builtLabel": "≈ 688 compresseur (dernière année)",
    "designer": "Gordon Buehrig",
    "engine": "V8 4,7 L à compresseur",
    "power": "≈ 170 ch",
    "topSpeed": "≈ 175 km/h",
    "transmission": "Présélective 4 rapports",
    "drivetrain": "Traction avant",
    "value": "≈ 0,8 M$",
    "valueUSDM": 0.8,
    "rarity": 70,
    "rarityLabel": "≈ 688 exemplaires",
    "status": "existe",
    "people": [
      "Gordon Buehrig"
    ],
    "storyType": "design",
    "tags": [
      "coffin-nose",
      "phares escamotables",
      "MoMA"
    ],
    "featured": false,
    "accent": "ocre",
    "tagline": "Le chef-d'œuvre Art déco condamné l'année de sa naissance",
    "pullQuote": "On l'a baptisée « coffin-nose » sans deviner que ce nez de cercueil enterrerait la marque qui l'avait rêvée la même année.",
    "story": "Tournez la manivelle, et deux paupières chromées se relèvent lentement sur le capot. Dans la pénombre d'un garage de 1937, c'est un visage qui s'ouvre les yeux : la Cord 812 Supercharged n'a pas de phares, elle a un regard. Sous la calandre en persiennes horizontales, ce capot bas et fuyant que les Américains surnomment déjà « coffin-nose » — nez de cercueil — ne ressemble à rien de ce qui roule alors sur les routes du continent.\n\nGordon Buehrig l'a dessinée comme on sculpte une promesse. Pas de marchepieds, pas de calandre verticale, pas de phares en saillie : une carrosserie qui semble avoir été coulée d'un seul geste, lisse comme un galet de bronze. Et sous cette robe, l'audace continue. La traction avant — rareté insolente pour l'Amérique de l'époque — libère le plancher et abaisse la silhouette au ras du bitume. Le V8 de 4,7 litres, gavé par son compresseur, pousse les ≈ 170 chevaux vers les ≈ 175 km/h, tandis que la boîte présélective laisse le conducteur « composer » son rapport d'un doigt, comme on prépare une réplique avant de la lancer.\n\nElle était trop belle, trop tôt, trop chère. À peine ≈ 688 exemplaires à compresseur sortent des ateliers avant que les portes ne se referment : Cord s'effondre l'année même où elle livre son plus pur sommet. Le destin a le sens du tragique soigné.\n\nMais les chefs-d'œuvre condamnés ne meurent pas tout à fait. En 1951, le Museum of Modern Art de New York accroche la 810/812 au rang d'œuvre d'art permanente. Le « nez de cercueil » avait raison : il aura enterré sa marque, et survécu à tout le reste.",
    "facts": [
      {
        "year": "1936",
        "label": "Lancement de la Cord 810"
      },
      {
        "year": "1937",
        "label": "La 812 reçoit le compresseur"
      },
      {
        "year": "1937",
        "label": "Cord disparaît la même année"
      },
      {
        "year": "1951",
        "label": "Consacrée au MoMA de New York"
      }
    ],
    "image": "/cars/cord-812-supercharged.webp",
    "gallery": [
      "/cars/cord-812-supercharged-3.webp",
      "/cars/cord-812-supercharged-2.webp",
      "/cars/cord-812-supercharged-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "bugatti-type-41-royale",
      "bugatti-type-57sc-atlantic",
      "mercedes-540k-special-roadster"
    ]
  },
  {
    "slug": "buick-y-job",
    "name": "Buick Y-Job",
    "shortName": "Buick Y-Job",
    "maker": "Buick",
    "country": "États-Unis",
    "countryCode": "US",
    "flag": "🇺🇸",
    "era": "1930s",
    "yearStart": 1938,
    "yearEnd": 1938,
    "years": "1938",
    "built": 1,
    "builtLabel": "Pièce unique · la première concept-car",
    "designer": "Harley Earl",
    "engine": "8 cyl. en ligne 5,2 L",
    "power": "≈ 141 ch",
    "topSpeed": "≈ 140 km/h",
    "drivetrain": "Propulsion",
    "value": "Inestimable · patrimoine General Motors",
    "valueUSDM": null,
    "rarity": 91,
    "rarityLabel": "Pièce unique",
    "status": "existe",
    "people": [
      "Harley Earl"
    ],
    "storyType": "pionnière",
    "tags": [
      "première concept-car",
      "phares escamotables",
      "vitres électriques"
    ],
    "featured": false,
    "accent": "steel",
    "tagline": "La voiture qui a rêvé l'avenir avant tout le monde",
    "pullQuote": "Avant elle, on dessinait des automobiles ; après elle, on dessinait des promesses — la Y-Job a inventé le geste même du rêve carrossé.",
    "story": "Détroit, 1938. Sur l'asphalte luisant d'une nuit d'usine, une silhouette basse et interminable glisse comme une rumeur. Pas de phares saillants pour trahir son visage : ils dorment, escamotés derrière la tôle, et la calandre s'étire à l'horizontale, mince, féline, première du genre. Personne n'a encore vu pareille chose. Personne ne sait même comment l'appeler. On finira par dire : « concept car ». Elle est la toute première.\n\nHarley Earl l'a voulue ainsi. Patron du Art and Colour Section de General Motors, ce géant venu d'Hollywood ne dessinait pas des machines, il mettait en scène des désirs. La Y-Job — le « Y » dépassant le « X » des prototypes ordinaires — est son laboratoire personnel, son terrain de jeu et son manifeste. Sous le capac interminable ronronnent huit cylindres en ligne, cinq litres et des poussières, quelque cent quarante et un chevaux qui la poussent vers les cent quarante kilomètres-heure. Mais la mécanique n'est que prétexte. Le vrai moteur, ici, c'est l'audace.\n\nVitres qui montent et descendent d'un doigt électrique, capote qui disparaît seule, poignées affleurantes, ailes fondues dans la carrosserie : tout ce que l'automobile deviendra, elle l'invente d'un coup, vingt ans à l'avance. Earl la conduira lui-même, des années durant, jusqu'à chez lui, comme on promène une maîtresse trop belle pour être partagée.\n\nElle n'a jamais été vendue. Jamais reproduite. Pièce unique, elle dort aujourd'hui dans les collections de General Motors, intacte, élégante, prophétique. Toutes les voitures de rêve qui suivirent — chaque concept tournant sur son socle lumineux dans un salon — descendent d'elle. La Y-Job n'a pas roulé vers l'avenir : elle l'a dessiné, et puis elle l'a attendu.",
    "facts": [
      {
        "year": "1938",
        "label": "Naissance de la première concept-car"
      },
      {
        "year": "1940",
        "label": "Harley Earl l'utilise au quotidien"
      },
      {
        "year": "1951",
        "label": "La Buick LeSabre prend le relais"
      },
      {
        "year": "2016",
        "label": "Inscrite au National Historic Vehicle Register"
      }
    ],
    "image": "/cars/buick-y-job.webp",
    "gallery": [
      "/cars/buick-y-job-3.webp",
      "/cars/buick-y-job-2.webp",
      "/cars/buick-y-job-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "tucker-48-torpedo",
      "bugatti-type-41-royale",
      "ford-v8-model-40-bonnie-clyde"
    ]
  },
  {
    "slug": "hispano-suiza-dubonnet-xenia",
    "name": "Hispano-Suiza H6B « Dubonnet Xenia »",
    "shortName": "Dubonnet Xenia",
    "maker": "Hispano-Suiza",
    "country": "France",
    "countryCode": "FR",
    "flag": "🇫🇷",
    "era": "1930s",
    "yearStart": 1938,
    "yearEnd": 1938,
    "years": "1938",
    "built": 1,
    "builtLabel": "Pièce unique (André Dubonnet)",
    "carrossier": "Saoutchik",
    "engine": "6 cyl. en ligne 8,0 L",
    "power": "≈ 160 ch",
    "topSpeed": "≈ 160 km/h",
    "drivetrain": "Propulsion",
    "value": "Joyau de musée · inestimable",
    "valueUSDM": null,
    "rarity": 94,
    "rarityLabel": "Pièce unique",
    "status": "existe",
    "people": [
      "André Dubonnet"
    ],
    "storyType": "design",
    "tags": [
      "aérodynamique",
      "portes coulissantes courbes",
      "Occupation"
    ],
    "featured": false,
    "accent": "oxblood",
    "tagline": "La caresse de métal qu'un veuf a sculptée dans le deuil",
    "pullQuote": "Ce n'est pas une voiture : c'est une lettre d'amour coulée dans l'aluminium, où chaque courbe murmure le nom d'une morte.",
    "story": "Imaginez un homme seul devant une feuille blanche, en 1938, qui refuse de pleurer comme tout le monde. André Dubonnet ne dépose pas de fleurs sur une tombe : il commande une voiture. As de l'aviation de la Grande Guerre, héritier d'une fortune d'apéritifs, il a déjà tout perdu de ce qui comptait — son épouse, Xenia, emportée trop tôt. Alors il décide de la faire revivre en courbes, en chrome et en vent.\n\nIl confie son chagrin au carrossier le plus extravagant de Paris, Jacques Saoutchik. Ce que celui-ci enroule autour du robuste six-cylindres de huit litres tient moins de la carrosserie que de la sculpture aérodynamique. Le profil fend l'air comme une goutte de mercure ; les vitres latérales épousent la courbe du toit en un seul geste fluide. Et puis il y a ces portes — des portes coulissantes courbes, qui ne s'ouvrent pas mais glissent le long de la caisse, silencieuses, comme on referme doucement une porte de chambre sur quelqu'un qui dort. À cent soixante chevaux, elle file vers cent soixante à l'heure, mais c'est l'immobilité de sa beauté qui coupe le souffle.\n\nPuis vient l'ombre. L'Occupation tombe sur la France, et les Allemands ont l'œil sur tout ce qui brille. On cache la « Xenia ». Pendant des années, ce bijou disparaît, dissimulé, soustrait aux pillages, retenant son souffle comme une veuve sous un voile.\n\nElle survivra à la guerre, seule de son espèce, unique au monde. Aujourd'hui choyée dans les collections Mullin puis Petersen, elle veille encore, intacte. André avait juré de garder Xenia vivante. Regardez-la luire sous les projecteurs : « le veuf a gagné. »",
    "facts": [
      {
        "year": "1938",
        "label": "André Dubonnet commande l'unique exemplaire"
      },
      {
        "year": "1938",
        "label": "Saoutchik habille la carrosserie aérodynamique"
      },
      {
        "year": "1940",
        "label": "Cachée durant l'Occupation allemande"
      },
      {
        "year": "1945",
        "label": "Survivante unique d'après-guerre"
      },
      {
        "year": "2011",
        "label": "Joyau des collections Mullin puis Petersen"
      }
    ],
    "image": "/cars/hispano-suiza-dubonnet-xenia.webp",
    "gallery": [
      "/cars/hispano-suiza-dubonnet-xenia-3.webp",
      "/cars/hispano-suiza-dubonnet-xenia-2.webp",
      "/cars/hispano-suiza-dubonnet-xenia-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "bugatti-type-41-royale",
      "bugatti-type-57sc-atlantic",
      "mercedes-540k-special-roadster"
    ]
  },
  {
    "slug": "talbot-lago-t150c-teardrop",
    "name": "Talbot-Lago T150-C SS « Goutte d’Eau »",
    "shortName": "Talbot-Lago Teardrop",
    "maker": "Talbot-Lago",
    "country": "France",
    "countryCode": "FR",
    "flag": "🇫🇷",
    "era": "1930s",
    "yearStart": 1938,
    "yearEnd": 1938,
    "years": "1938",
    "built": 16,
    "builtLabel": "≈ 16 exemplaires (Figoni et Falaschi)",
    "carrossier": "Figoni et Falaschi",
    "engine": "6 cyl. en ligne 4,0 L",
    "power": "≈ 140 ch",
    "topSpeed": "≈ 185 km/h",
    "transmission": "Présélective Wilson",
    "drivetrain": "Propulsion",
    "value": "Plusieurs M$",
    "valueUSDM": 7,
    "rarity": 87,
    "rarityLabel": "≈ 16 exemplaires",
    "status": "existe",
    "people": [],
    "storyType": "design",
    "tags": [
      "goutte d’eau",
      "Art déco",
      "concours d’élégance"
    ],
    "featured": false,
    "accent": "steel",
    "tagline": "La larme d’acier que la France a sculptée dans la lumière",
    "pullQuote": "Elle ne roule pas, elle ruisselle : une goutte d’eau figée à l’instant de tomber, et qui n’est jamais retombée.",
    "story": "Pelouse de Paris, fin des années trente. Le soleil glisse sur une carrosserie qui semble avoir été versée plutôt que martelée. Les têtes se tournent, les conversations s’éteignent. Devant la foule des concours d’élégance, la Talbot-Lago « Goutte d’Eau » avance comme une promesse : un flanc sans une seule arête, une croupe qui fuit le regard, des ailes qui enveloppent les roues comme une étoffe mouillée. On ne sait plus si l’on regarde une automobile ou la mémoire d’une vague.\n\nDerrière ce prodige, deux noms cousus l’un à l’autre : Giuseppe Figoni, le carrossier-sculpteur d’origine italienne, et son associé Ovidio Falaschi. Là où les autres dessinaient des voitures, Figoni dessinait du mouvement immobile. Sous la robe, pourtant, rien de décoratif : un six-cylindres en ligne de quatre litres, environ cent quarante chevaux, et cette merveille d’ingénierie qu’est la boîte présélective Wilson, qui permettait d’engager le rapport d’un doigt avant même de l’appeler. Près de cent quatre-vingt-cinq kilomètres à l’heure — une vitesse de fauve sous une peau de soie.\n\nElles ne furent qu’une seize, peut-être moins. Chacune unique, chacune façonnée à la main, chacune une obsession. Quand la guerre s’abattit sur l’Europe, plusieurs disparurent, cachées, démontées, oubliées dans des granges. Les survivantes, elles, sont devenues des reliques : on les compte sur les doigts, on les chiffre en millions, on les expose comme on exposerait un Brancusi.\n\nMais la « Goutte d’Eau » se moque des chiffres. Elle reste, soixante-quinze ans plus tard, ce qu’elle fut à la première seconde : une larme que le métal a refusé de laisser tomber.",
    "facts": [
      {
        "year": "1937",
        "label": "Figoni et Falaschi dessinent la « goutte »"
      },
      {
        "year": "1938",
        "label": "Lancement sur châssis T150-C SS"
      },
      {
        "year": "1938",
        "label": "Triomphe aux concours d’élégance"
      },
      {
        "year": "1939",
        "label": "La guerre disperse les exemplaires"
      },
      {
        "year": "2010",
        "label": "Cotée à plusieurs millions de dollars"
      }
    ],
    "image": "/cars/talbot-lago-t150c-teardrop.webp",
    "gallery": [
      "/cars/talbot-lago-t150c-teardrop-3.webp",
      "/cars/talbot-lago-t150c-teardrop-2.webp",
      "/cars/talbot-lago-t150c-teardrop-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "bugatti-type-41-royale",
      "bugatti-type-57sc-atlantic",
      "mercedes-540k-special-roadster"
    ]
  },
  {
    "slug": "tucker-48-torpedo",
    "name": "Tucker 48 « Torpedo »",
    "shortName": "Tucker 48",
    "maker": "Tucker",
    "country": "États-Unis",
    "countryCode": "US",
    "flag": "🇺🇸",
    "era": "1940s",
    "yearStart": 1948,
    "yearEnd": 1948,
    "years": "1948",
    "built": 51,
    "builtLabel": "51 construites · 47 survivent",
    "designer": "Alex Tremulis",
    "engine": "Flat-6 5,5 L en position arrière",
    "power": "≈ 166 ch",
    "topSpeed": "≈ 190 km/h",
    "drivetrain": "Propulsion, moteur arrière",
    "value": "Jusqu’à ≈ 2,9 M$",
    "valueUSDM": 2.9,
    "rarity": 86,
    "rarityLabel": "51 exemplaires",
    "status": "existe",
    "people": [
      "Preston Tucker"
    ],
    "storyType": "pionnière",
    "tags": [
      "phare central directionnel",
      "sécurité",
      "rêve brisé"
    ],
    "featured": false,
    "accent": "racing",
    "tagline": "L’avenir que l’Amérique a refusé de regarder en face",
    "pullQuote": "Cinquante et une carrosseries de bronze, un œil unique au front, et le rêve d’un seul homme broyé entre Detroit et un tribunal qui finit par l’acquitter.",
    "story": "Chicago, 1948. Une foule se presse derrière les vitres d’une usine immense, et soudain la chose apparaît : longue, basse, fendue comme un projectile, avec au milieu du capot un troisième phare — un œil cyclopéen qui pivote dans les virages pour éclairer là où la route se dérobe. Personne n’a jamais rien vu de tel. Personne ne sait encore qu’il n’en sortira que cinquante et une.\n\nL’homme qui sourit sur l’estrade s’appelle Preston Tucker, et il a promis l’impossible : une voiture qui protège ses occupants au lieu de les sacrifier. Sous la ligne dessinée par Alex Tremulis se cache une obsession de la survie — tableau de bord capitonné, zone refuge sous la planche de bord, pare-brise conçu pour s’éjecter d’un coup plutôt que de lacérer. À l’arrière, un flat-six de 5,5 litres pousse cette torpille de bronze vers les 190 km/h, dans un murmure grave que les ingénieurs de Detroit n’osent pas imaginer. C’était 1948 ; on aurait juré 1968.\n\nMais l’avenir, parfois, dérange trop de monde. Une enquête s’abat, un procès retentissant accuse Tucker de fraude, la presse l’éreinte, les capitaux fuient, l’usine se tait. En 1949, le verdict tombe : « acquitté », sur toute la ligne. Trop tard. Il ne reste plus rien à acquitter qu’un rêve déjà mort, et cinquante et une voitures orphelines.\n\nQuarante ans plus tard, Coppola rallume les projecteurs sur cet homme brisé, et le mythe renaît. Aujourd’hui, quarante-sept Torpedo survivent, s’arrachant jusqu’à près de trois millions de dollars. Chacune roule comme une accusation silencieuse : voici ce que l’Amérique aurait pu être, si elle avait osé.",
    "facts": [
      {
        "year": "1947",
        "label": "Premier prototype dévoilé à Chicago"
      },
      {
        "year": "1948",
        "label": "Cinquante et un exemplaires assemblés"
      },
      {
        "year": "1949",
        "label": "Procès pour fraude, acquittement total"
      },
      {
        "year": "1988",
        "label": "Coppola ressuscite le mythe au cinéma"
      },
      {
        "year": "2024",
        "label": "Cote atteignant près de 2,9 M$"
      }
    ],
    "image": "/cars/tucker-48-torpedo.webp",
    "gallery": [
      "/cars/tucker-48-torpedo-3.webp",
      "/cars/tucker-48-torpedo-2.webp",
      "/cars/tucker-48-torpedo-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "buick-y-job",
      "bugatti-type-41-royale",
      "ford-v8-model-40-bonnie-clyde"
    ]
  },
  {
    "slug": "jaguar-d-type",
    "name": "Jaguar D-Type",
    "shortName": "Jaguar D-Type",
    "maker": "Jaguar",
    "country": "Royaume-Uni",
    "countryCode": "GB",
    "flag": "🇬🇧",
    "era": "1950s",
    "yearStart": 1954,
    "yearEnd": 1957,
    "years": "1954–1957",
    "built": 75,
    "builtLabel": "≈ 75 exemplaires",
    "engine": "6 cyl. XK 3,4 L",
    "power": "≈ 250 ch",
    "topSpeed": "≈ 280 km/h",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "21,78 M$ (2016)",
    "valueUSDM": 21.78,
    "rarity": 84,
    "rarityLabel": "≈ 75 exemplaires",
    "status": "existe",
    "people": [],
    "storyType": "course",
    "tags": [
      "monocoque",
      "aileron",
      "trois victoires au Mans"
    ],
    "featured": false,
    "accent": "racing",
    "tagline": "L'avion sans ailes qui a dompté trois fois Le Mans",
    "pullQuote": "Sa coque venait des cieux, son aileron fendait la nuit de la Sarthe ; on aurait juré qu'elle voulait décoller plutôt que courir.",
    "story": "Trois heures du matin sur la ligne droite des Hunaudières. La nuit de la Sarthe est un mur d'encre, et soudain elle le déchire : un museau bas, une robe verte luisante de rosée, un aileron dressé comme une nageoire de requin qui tranche l'air à près de 280 km/h. La Jaguar D-Type ne roule pas, elle plane à ras du bitume, et le grondement de son six-cylindres XK reste suspendu dans l'air longtemps après que les phares se soient évanouis.\n\nCe frisson, elle le doit à une hérésie venue du ciel. Pendant que ses rivales empilaient des tubes et des tôles, Jaguar emprunta aux avionneurs leur secret le plus intime : la monocoque. Une coque autoporteuse, aérodynamique, où la structure et la peau ne font qu'un — la voiture devient sa propre ossature, légère et tendue comme un fuselage. L'aileron, lui, n'est pas une coquetterie : il maintient le cap quand la machine atteint des vitesses où l'asphalte cesse d'être une certitude.\n\nLe verdict tomba sur le seul tribunal qui comptait. Les 24 Heures du Mans, cette épreuve qui broie les hommes et les moteurs, la couronnèrent « trois fois reine » : 1955, 1956, 1957. Trois aubes consécutives où la D-Type franchit la ligne pendant que ses adversaires fumaient sur le bas-côté. Jamais Le Mans n'avait été à ce point la chasse gardée d'une seule silhouette.\n\nÀ peine soixante-quinze exemplaires sortirent de Coventry, et chacun porte ces victoires comme des cicatrices d'honneur. En 2016, l'une d'elles changea de mains pour 21,78 millions de dollars — la Jaguar la plus chère jamais vendue. On n'achète pas une voiture, ce jour-là : on achète trois nuits de gloire que la Sarthe refuse d'oublier.",
    "facts": [
      {
        "year": "1954",
        "label": "Naissance de la monocoque aéronautique"
      },
      {
        "year": "1955",
        "label": "Première victoire aux 24 Heures du Mans"
      },
      {
        "year": "1956",
        "label": "Deuxième couronne mancelle consécutive"
      },
      {
        "year": "1957",
        "label": "Troisième triomphe au Mans"
      },
      {
        "year": "2016",
        "label": "Vendue 21,78 millions de dollars"
      }
    ],
    "image": "/cars/jaguar-d-type.webp",
    "gallery": [
      "/cars/jaguar-d-type-3.webp",
      "/cars/jaguar-d-type-2.webp",
      "/cars/jaguar-d-type-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "aston-martin-dbr1",
      "ferrari-250-testa-rossa",
      "jaguar-xkss-steve-mcqueen"
    ]
  },
  {
    "slug": "mercedes-300sl-gullwing",
    "name": "Mercedes-Benz 300 SL « Gullwing »",
    "shortName": "300 SL Gullwing",
    "maker": "Mercedes-Benz",
    "country": "Allemagne",
    "countryCode": "DE",
    "flag": "🇩🇪",
    "era": "1950s",
    "yearStart": 1954,
    "yearEnd": 1957,
    "years": "1954–1957",
    "built": 1400,
    "builtLabel": "1 400 coupés",
    "engine": "6 cyl. en ligne 3,0 L à injection directe",
    "power": "215 ch",
    "topSpeed": "> 250 km/h",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "≈ 1,5 à 7 M$",
    "valueUSDM": 7,
    "rarity": 72,
    "rarityLabel": "1 400 coupés",
    "status": "existe",
    "people": [],
    "storyType": "design",
    "tags": [
      "portes papillon",
      "injection directe",
      "première mondiale"
    ],
    "featured": false,
    "accent": "steel",
    "tagline": "Quand l'acier apprit à déployer ses ailes",
    "pullQuote": "Elle ne s'ouvrait pas comme une voiture : elle se dépliait comme un oiseau de proie qui s'apprête à fondre sur l'asphalte brûlant.",
    "story": "New York, février 1954. Sous les lustres de l'International Motor Sports Show, une foule se presse autour d'une silhouette basse et tendue. Puis, sans prévenir, deux portes s'élèvent vers le plafond, charnières au sommet du toit, et la salle entière retient son souffle. On dirait un rapace qui ouvre les ailes. Le nom est trouvé avant même qu'on l'ait cherché : « Gullwing ». L'Amérique vient de tomber amoureuse d'une Allemande.\n\nCe geste théâtral n'était pourtant pas une coquetterie. Le châssis tubulaire, d'une finesse d'orfèvre, montait si haut sur les flancs qu'une portière ordinaire devenait impossible. Les ingénieurs de Stuttgart firent de cette contrainte un coup de génie : on entrerait par le ciel. Sous le long capot, autre prodige, un six-cylindres en ligne incliné recevait la toute première injection directe d'essence jamais montée sur une voiture de série. Là où les rivales s'étranglaient sur leurs carburateurs, la 300 SL respirait à pleins poumons : 215 chevaux, et plus de 250 km/h. En 1954, c'était la voiture de série la plus rapide du monde.\n\nMais ce qui hante encore, c'est l'objet lui-même. Mille quatre cents coupés, pas un de plus, façonnés pour une élite qui voulait la vitesse sans renoncer à la beauté. Gary Cooper en posséda une, Sophia Loren aussi ; chacune devint le prolongement charnel de son propriétaire.\n\nAujourd'hui, lorsqu'une Gullwing déploie lentement ses portes dans le silence feutré d'une vente aux enchères, et que les enchères s'envolent vers les sept millions, on comprend que Mercedes n'avait pas construit une automobile. Elle avait sculpté un battement d'ailes figé dans l'acier, et le temps n'a jamais osé le refermer.",
    "facts": [
      {
        "year": "1954",
        "label": "Révélation au salon de New York"
      },
      {
        "year": "1954",
        "label": "Première injection directe de série"
      },
      {
        "year": "1955",
        "label": "Voiture de série la plus rapide"
      },
      {
        "year": "1957",
        "label": "Fin du coupé, 1 400 exemplaires"
      }
    ],
    "image": "/cars/mercedes-300sl-gullwing.webp",
    "gallery": [
      "/cars/mercedes-300sl-gullwing-3.webp",
      "/cars/mercedes-300sl-gullwing-2.webp",
      "/cars/mercedes-300sl-gullwing-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "mercedes-300slr-uhlenhaut-coupe",
      "mercedes-540k-special-roadster",
      "bugatti-type-41-royale"
    ]
  },
  {
    "slug": "cadillac-fleetwood-elvis",
    "name": "Cadillac Fleetwood Series 60 « Pink Cadillac » d’Elvis",
    "shortName": "Pink Cadillac d’Elvis",
    "maker": "Cadillac",
    "country": "États-Unis",
    "countryCode": "US",
    "flag": "🇺🇸",
    "era": "1950s",
    "yearStart": 1955,
    "yearEnd": 1955,
    "years": "1955",
    "built": null,
    "builtLabel": "Exemplaire unique d’Elvis Presley",
    "engine": "V8 5,4 L",
    "power": "≈ 230 ch",
    "topSpeed": "≈ 175 km/h",
    "drivetrain": "Propulsion",
    "value": "Inestimable · conservée à Graceland",
    "valueUSDM": null,
    "rarity": 80,
    "rarityLabel": "Icône unique",
    "status": "existe",
    "people": [
      "Elvis Presley",
      "Gladys Presley"
    ],
    "storyType": "célébrité",
    "tags": [
      "rock’n’roll",
      "Elvis Rose",
      "Graceland"
    ],
    "featured": true,
    "accent": "oxblood",
    "tagline": "Le rose d’un fils, offert à une mère qui ne conduisait pas",
    "pullQuote": "Elle n’a jamais avalé un kilomètre au volant de Gladys ; elle n’avait qu’à exister, rose et immobile, comme une promesse tenue.",
    "story": "Memphis, 1955. La nuit sent l’essence chaude et la sueur des salles. Sur le bitume luisant, une longue Fleetwood Series 60 attend, et sa carrosserie n’est pas d’un rose ordinaire : c’est un rose impossible, un rose qui n’existait sur aucune planche de teintes, un rose qu’un gamin du Mississippi a fait mélanger jusqu’à ce qu’il ressemble exactement à ce qu’il voyait quand il fermait les yeux. On l’appellera l’« Elvis Rose ». Sous le long capot dort un V8 de 5,4 litres, près de 230 chevaux capables de lancer la bête vers 175 km/h — mais la vitesse, ici, n’est qu’un détail.\n\nCar cette Cadillac n’a pas été conçue pour courir. Elle a été conçue pour aimer. Elvis Presley, dont les disques commencent à incendier l’Amérique, l’offre à sa mère, Gladys. Le geste est désarmant : Gladys ne conduit pas. Elle ne tournera jamais la clé, ne sentira jamais le couple monter dans ses reins. Le cadeau le plus extravagant du rock’n’roll est, au fond, une déclaration immobile — un fils qui dit « regarde ce que je peux faire pour toi » à la femme qui l’a élevé dans la pauvreté.\n\nAlors la voiture devient autre chose qu’une voiture. Elle devient relique. Garée, choyée, photographiée, elle incarne d’un seul coup l’insolente démesure du rêve américain et la tendresse d’un garçon qui n’oublie pas d’où il vient. L’acier, le chrome, la peinture : tout cela ne raconte plus que l’amour.\n\nAujourd’hui encore, elle veille à Graceland, inestimable, ses flancs roses captant la lumière comme une mémoire qu’on refuse de laisser pâlir. On peut posséder mille Cadillac. On ne peut pas en posséder une seule comme celle-là.",
    "facts": [
      {
        "year": "1955",
        "label": "Acquise et repeinte « Elvis Rose »"
      },
      {
        "year": "1955",
        "label": "Offerte à sa mère Gladys Presley"
      },
      {
        "year": "1958",
        "label": "Décès de Gladys Presley"
      },
      {
        "year": "1977",
        "label": "Mort d’Elvis ; legs à Graceland"
      },
      {
        "year": "1982",
        "label": "Exposée au public à Graceland"
      }
    ],
    "image": "/cars/cadillac-fleetwood-elvis.webp",
    "gallery": [
      "/cars/cadillac-fleetwood-elvis-3.webp",
      "/cars/cadillac-fleetwood-elvis-2.webp",
      "/cars/cadillac-fleetwood-elvis-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "jaguar-xkss-steve-mcqueen",
      "duesenberg-ssj",
      "shelby-cobra-csx2000"
    ]
  },
  {
    "slug": "mercedes-300slr-uhlenhaut-coupe",
    "name": "Mercedes-Benz 300 SLR « Uhlenhaut Coupé »",
    "shortName": "Uhlenhaut Coupé",
    "maker": "Mercedes-Benz",
    "country": "Allemagne",
    "countryCode": "DE",
    "flag": "🇩🇪",
    "era": "1950s",
    "yearStart": 1955,
    "yearEnd": 1955,
    "years": "1955",
    "built": 2,
    "builtLabel": "2 exemplaires",
    "designer": "Rudolf Uhlenhaut",
    "engine": "8 cyl. en ligne 3,0 L (dérivé F1 W196)",
    "power": "≈ 310 ch",
    "topSpeed": "≈ 290 km/h",
    "transmission": "Manuelle 5 rapports",
    "drivetrain": "Propulsion",
    "value": "143 M$ (135 M€, 2022) — la plus chère du monde",
    "valueUSDM": 143,
    "rarity": 100,
    "rarityLabel": "2 exemplaires",
    "status": "existe",
    "people": [
      "Rudolf Uhlenhaut"
    ],
    "storyType": "design",
    "tags": [
      "record du monde",
      "portes papillon",
      "jamais engagée en course"
    ],
    "featured": true,
    "accent": "steel",
    "tagline": "La voiture de course qui n'a jamais couru",
    "pullQuote": "Deux coupés d'argent, taillés pour la piste et condamnés à ne jamais y poser une roue : la plus belle frustration de l'histoire automobile.",
    "story": "Stuttgart, été 1955. Dans un atelier où l'on ne parle qu'à voix basse, deux carrosseries d'aluminium poli attendent, leurs flancs lisses comme la peau d'un fauve au repos. On soulève une portière : elle se déploie vers le ciel, papillon d'acier, et dévoile un habitacle conçu non pour le confort mais pour la guerre. Sous le capot bat un huit-cylindres en ligne de trois litres, descendu tout droit de la monoplace de Grand Prix W196, capable de pousser l'engin à près de 290 km/h. À l'époque, rien ne roule plus vite sur la route.\n\nL'homme derrière ce miracle s'appelle Rudolf Uhlenhaut, ingénieur en chef du département course, pilote secret assez doué pour égaler ses propres champions. Il rêve d'un coupé fermé qui dominerait les routes du monde. Mais le destin a déjà tranché. En juin 1955, la catastrophe du Mans emporte plus de quatre-vingts spectateurs, et Mercedes-Benz, frappée au cœur, se retire de la compétition à la fin de la saison.\n\nLes deux coupés ne verront jamais une grille de départ. Trop beaux, trop rapides, nés trop tard. Uhlenhaut, dit-on, en gardera un comme voiture de fonction, traversant l'Allemagne à des allures que nul agent n'osait verbaliser. On les surnommera de son nom : « Uhlenhaut Coupé », signature d'un homme et d'une ambition foudroyée.\n\nIl aura fallu attendre mai 2022 pour que le monde mesure ce qu'il avait perdu. Lors d'une vente privée à huis clos, l'un des deux exemplaires change de mains pour 135 millions d'euros, environ 143 millions de dollars. La voiture la plus chère jamais vendue. Une légende qui n'a jamais franchi une ligne d'arrivée, et qui, pour cela même, ne sera jamais rattrapée.",
    "facts": [
      {
        "year": "1955",
        "label": "Construction de deux coupés"
      },
      {
        "year": "1955",
        "label": "Moteur F1 W196, près de 290 km/h"
      },
      {
        "year": "1955",
        "label": "Le Mans : Mercedes quitte la course"
      },
      {
        "year": "1955",
        "label": "Jamais engagés, gardés par Uhlenhaut"
      },
      {
        "year": "2022",
        "label": "Vendu 143 M$, record mondial absolu"
      }
    ],
    "image": "/cars/mercedes-300slr-uhlenhaut-coupe.webp",
    "gallery": [
      "/cars/mercedes-300slr-uhlenhaut-coupe-3.webp",
      "/cars/mercedes-300slr-uhlenhaut-coupe-2.webp",
      "/cars/mercedes-300slr-uhlenhaut-coupe-4.webp"
    ],
    "turntable": [
      "/cars/mercedes-300slr-uhlenhaut-coupe-t2.webp",
      "/cars/mercedes-300slr-uhlenhaut-coupe-t3.webp",
      "/cars/mercedes-300slr-uhlenhaut-coupe-t4.webp",
      "/cars/mercedes-300slr-uhlenhaut-coupe-t5.webp",
      "/cars/mercedes-300slr-uhlenhaut-coupe-t6.webp",
      "/cars/mercedes-300slr-uhlenhaut-coupe-t7.webp",
      "/cars/mercedes-300slr-uhlenhaut-coupe-t8.webp"
    ],
    "video360": "/cars/360/mercedes-300slr-uhlenhaut-coupe.mp4",
    "relatedSlugs": [
      "mercedes-300sl-gullwing",
      "mercedes-540k-special-roadster",
      "bugatti-type-41-royale"
    ]
  },
  {
    "slug": "porsche-550-spyder-james-dean",
    "name": "Porsche 550 Spyder « Little Bastard » de James Dean",
    "shortName": "Little Bastard",
    "maker": "Porsche",
    "country": "Allemagne",
    "countryCode": "DE",
    "flag": "🇩🇪",
    "era": "1950s",
    "yearStart": 1955,
    "yearEnd": 1955,
    "years": "1955",
    "built": 90,
    "builtLabel": "≈ 90 Spyder · le n°130 unique et perdu",
    "engine": "Flat-4 1,5 L",
    "power": "≈ 110 ch",
    "topSpeed": "≈ 220 km/h",
    "weight": "≈ 590 kg",
    "drivetrain": "Moteur central, propulsion",
    "value": "Disparue · 1 M$ de récompense (2005)",
    "valueUSDM": null,
    "rarity": 99,
    "rarityLabel": "Disparue",
    "status": "disparue",
    "people": [
      "James Dean"
    ],
    "storyType": "tragédie",
    "tags": [
      "maudite",
      "tueuse de géants",
      "disparue"
    ],
    "featured": true,
    "accent": "oxblood",
    "tagline": "Neuf jours d'amour, puis l'éternité de la malédiction",
    "pullQuote": "Elle pesait moins qu'un homme et tuait des géants ; quand elle s'est tue, elle a emporté son pilote, puis elle s'est volatilisée.",
    "story": "Le crépuscule tombe sur la route 466, quelque part dans la poussière dorée de Cholame, en Californie. Une lame d'argent file à ras du bitume, si basse, si nue, qu'on dirait une coulée de mercure égarée du ciel. Au volant, un garçon de vingt-quatre ans aux yeux d'orage. Sur le capot, peint à la main, un sobriquet qui sonne comme une prophétie : « Little Bastard ». Le 30 septembre 1955, à 18 h 20, la lame croise une Ford. Le silence qui suit durera soixante-dix ans.\n\nElle n'avait rien d'une foudroyeuse, pourtant. À peine quatre cylindres à plat, un litre et demi de cylindrée, cent dix chevaux à tout casser. Mais elle ne pesait que cinq cent quatre-vingt-dix kilos — une plume d'aluminium tendue sur un squelette d'acier. On la surnommait la « tueuse de géants » parce que, sur les circuits, ce poids plume humiliait les monstres américains gavés de litres. Stuttgart n'en a façonné qu'environ quatre-vingt-dix. Celle-ci, le numéro de châssis 130, était la seule à porter ce nom et ce destin.\n\nJames Dean l'avait acquise neuf jours plus tôt. Neuf jours. Le temps d'une lune de miel avec une mécanique. La légende veut que sir Alec Guinness, croisant la voiture la veille du départ, ait murmuré à l'acteur qu'il serait mort « dans une semaine » s'il y montait. Il avait tort d'un jour seulement.\n\nMais la vraie terreur commence après. Les épaves de la 550, dit-on, se mirent à mordre : un mécanicien écrasé, des pièces revendues qui blessent ou tuent leurs nouveaux propriétaires, un transporteur qui déraille. Puis, en 1960, l'ultime tour de magie — l'épave entière s'évanouit. Introuvable. En 2005, un million de dollars fut promis à qui la retrouverait. Personne n'a jamais touché la prime. Quelque part, peut-être, la « Little Bastard » dort encore, intacte et patiente, attendant son prochain géant.",
    "facts": [
      {
        "year": "1955",
        "label": "Stuttgart livre le châssis n°130"
      },
      {
        "year": "1955",
        "label": "James Dean l'achète, le 21 septembre"
      },
      {
        "year": "1955",
        "label": "Accident fatal sur la route 466"
      },
      {
        "year": "1960",
        "label": "L'épave disparaît sans laisser de trace"
      },
      {
        "year": "2005",
        "label": "Un million de dollars de récompense offert"
      }
    ],
    "image": "/cars/porsche-550-spyder-james-dean.webp",
    "gallery": [
      "/cars/porsche-550-spyder-james-dean-3.webp",
      "/cars/porsche-550-spyder-james-dean-2.webp",
      "/cars/porsche-550-spyder-james-dean-4.webp"
    ],
    "turntable": [
      "/cars/porsche-550-spyder-james-dean-t1.webp",
      "/cars/porsche-550-spyder-james-dean-t2.webp",
      "/cars/porsche-550-spyder-james-dean-t3.webp",
      "/cars/porsche-550-spyder-james-dean-t4.webp",
      "/cars/porsche-550-spyder-james-dean-t5.webp",
      "/cars/porsche-550-spyder-james-dean-t6.webp",
      "/cars/porsche-550-spyder-james-dean-t7.webp",
      "/cars/porsche-550-spyder-james-dean-t8.webp"
    ],
    "video360": "/cars/360/porsche-550-spyder-james-dean.mp4",
    "relatedSlugs": [
      "ford-v8-model-40-bonnie-clyde",
      "lincoln-continental-ss-100-x-jfk",
      "jaguar-d-type"
    ]
  },
  {
    "slug": "aston-martin-dbr1",
    "name": "Aston Martin DBR1",
    "shortName": "Aston Martin DBR1",
    "maker": "Aston Martin",
    "country": "Royaume-Uni",
    "countryCode": "GB",
    "flag": "🇬🇧",
    "era": "1950s",
    "yearStart": 1956,
    "yearEnd": 1959,
    "years": "1956–1959",
    "built": 5,
    "builtLabel": "5 exemplaires",
    "engine": "6 cyl. en ligne 3,0 L",
    "power": "≈ 250 ch",
    "topSpeed": "≈ 250 km/h",
    "transmission": "Manuelle 5 rapports",
    "drivetrain": "Propulsion",
    "value": "22,55 M$ (2017)",
    "valueUSDM": 22.55,
    "rarity": 93,
    "rarityLabel": "5 exemplaires",
    "status": "existe",
    "people": [
      "Carroll Shelby",
      "Roy Salvadori"
    ],
    "storyType": "course",
    "tags": [
      "Le Mans 1959",
      "châssis tubulaire",
      "record britannique"
    ],
    "featured": false,
    "accent": "racing",
    "tagline": "La belle anglaise qui a fait plier la Sarthe",
    "pullQuote": "Cinq carrosseries, une seule promesse : que le métal le plus mince du monde puisse, une nuit de juin, tenir tête aux dieux de Maranello.",
    "story": "Il est minuit passé sur le circuit de la Sarthe, en juin 1959. La pluie a séché, mais l'asphalte garde encore la mémoire des averses, et dans les phares jaunes qui balaient les Hunaudières, une silhouette verte file comme un secret qu'on n'aurait pas dû surprendre. La DBR1 ne rugit pas : elle murmure, basse, racée, sa carrosserie d'aluminium battue à la main si fine qu'on dirait une peau tendue sur un squelette de tubes d'acier. Cinq exemplaires seulement existeront jamais. Celui-ci court pour entrer dans l'Histoire.\n\nDerrière le volant, un Texan dégingandé au cœur fragile et au courage immense : Carroll Shelby. À ses côtés dans le baquet partagé, le flegmatique Roy Salvadori. Le châssis tubulaire ultraléger fait de la voiture une danseuse là où les autres sont des boxeurs ; le six-cylindres en ligne de trois litres chante une note métallique qui traverse les tribunes endormies. Tandis que les Ferrari, plus puissantes, s'effondrent une à une, dévorées par leur propre fougue, la fragile Aston tient. Heure après heure, elle tient.\n\nAu petit matin, l'impensable : la DBR1 franchit la ligne en tête des 24 Heures du Mans. Aston Martin, l'éternelle seconde, l'élégante perdante, vient de remporter la seule course qui comptait vraiment. « On avait construit une voiture pour gagner une fois, dira-t-on plus tard — et elle a gagné la bonne. »\n\nLe destin aime les fins somptueuses. En 2017, sous le marteau d'un commissaire-priseur, ce même fil d'aluminium et d'acier s'envole à 22,55 millions de dollars : record absolu pour une automobile britannique. La déesse verte avait tenu une nuit. Elle tiendra l'éternité.",
    "facts": [
      {
        "year": "1956",
        "label": "Naissance de la DBR1 à Feltham"
      },
      {
        "year": "1959",
        "label": "Victoire au Mans, Shelby et Salvadori"
      },
      {
        "year": "1959",
        "label": "Titre mondial des constructeurs pour Aston"
      },
      {
        "year": "2017",
        "label": "Record britannique : 22,55 M$ aux enchères"
      }
    ],
    "image": "/cars/aston-martin-dbr1.webp",
    "gallery": [
      "/cars/aston-martin-dbr1-3.webp",
      "/cars/aston-martin-dbr1-2.webp",
      "/cars/aston-martin-dbr1-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "ford-gt40",
      "shelby-cobra-daytona-coupe",
      "jaguar-d-type"
    ]
  },
  {
    "slug": "ferrari-250-testa-rossa",
    "name": "Ferrari 250 Testa Rossa",
    "shortName": "250 Testa Rossa",
    "maker": "Ferrari",
    "country": "Italie",
    "countryCode": "IT",
    "flag": "🇮🇹",
    "era": "1950s",
    "yearStart": 1957,
    "yearEnd": 1958,
    "years": "1957–1958",
    "built": 33,
    "builtLabel": "≈ 33 exemplaires",
    "carrossier": "Scaglietti",
    "engine": "V12 3,0 L",
    "power": "≈ 300 ch",
    "topSpeed": "≈ 270 km/h",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "≈ 16,4 M$",
    "valueUSDM": 16.4,
    "rarity": 85,
    "rarityLabel": "≈ 33 exemplaires",
    "status": "existe",
    "people": [],
    "storyType": "course",
    "tags": [
      "pontoon-fender",
      "Le Mans",
      "Scaglietti"
    ],
    "featured": false,
    "accent": "oxblood",
    "tagline": "La bête aux ailes ouvertes qui dévorait la nuit du Mans",
    "pullQuote": "On la reconnaissait avant de la voir : ce cri de douze cylindres qui montait du fond de la nuit comme une promesse de carnage tendre.",
    "story": "Trois heures du matin sur la ligne droite des Hunaudières. Les phares fendent l'obscurité française, et soudain elle surgit — la 250 Testa Rossa, ses ailes avant découpées en deux vagues de tôle, ce que les Anglais ont baptisé « pontoon-fender ». Sergio Scaglietti ne dessinait pas des carrosseries : il sculptait de la chair sur de l'aluminium. Les roues avant, mises à nu par l'échancrure des ailes, respiraient l'air brûlant et l'offraient aux freins comme on tend la gorge.\n\nSous le capot battait le cœur qui lui a donné son nom. Les couvre-culasses du V12 trois litres étaient peints en rouge — « testa rossa », tête rouge — petite vanité d'ingénieur devenue légende. Trois cents chevaux à peine, mais une voiture si légère, si juste, qu'elle frôlait les 270 km/h dans un hurlement de soie déchirée. Maranello n'en a façonné qu'une trentaine. Trente-trois fauves, pas davantage, lâchés sur les circuits du monde.\n\nEt le monde a plié. En 1958, au Mans, elle franchit la première la ligne après vingt-quatre heures de combat. Elle recommence en 1960. Puis en 1961. Trois fois reine de la Sarthe, comme si la nuit elle-même lui appartenait, comme si les autres ne couraient que pour mesurer leur retard.\n\nAujourd'hui, l'une d'elles s'est vendue autour de seize millions et demi de dollars. Mais le chiffre ment. On n'achète pas une Testa Rossa : on hérite d'un fantôme. Posez la main sur ces ailes ouvertes et vous sentez encore, sous la paume, la chaleur des Hunaudières et le tremblement d'un moteur qui refusait de mourir.",
    "facts": [
      {
        "year": "1957",
        "label": "Naissance du V12 à tête rouge"
      },
      {
        "year": "1958",
        "label": "Première victoire aux 24 Heures du Mans"
      },
      {
        "year": "1960",
        "label": "Deuxième triomphe au Mans"
      },
      {
        "year": "1961",
        "label": "Troisième couronne dans la Sarthe"
      },
      {
        "year": "2014",
        "label": "Vendue près de 16,4 M$"
      }
    ],
    "image": "/cars/ferrari-250-testa-rossa.webp",
    "gallery": [
      "/cars/ferrari-250-testa-rossa-3.webp",
      "/cars/ferrari-250-testa-rossa-2.webp",
      "/cars/ferrari-250-testa-rossa-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "jaguar-d-type",
      "aston-martin-dbr1",
      "ferrari-250-gto"
    ]
  },
  {
    "slug": "jaguar-xkss-steve-mcqueen",
    "name": "Jaguar XKSS « Green Rat » de Steve McQueen",
    "shortName": "XKSS Green Rat",
    "maker": "Jaguar",
    "country": "Royaume-Uni",
    "countryCode": "GB",
    "flag": "🇬🇧",
    "era": "1950s",
    "yearStart": 1957,
    "yearEnd": 1957,
    "years": "1957",
    "built": 16,
    "builtLabel": "16 exemplaires (incendie de Browns Lane)",
    "engine": "6 cyl. XK 3,4 L",
    "power": "≈ 250 ch",
    "topSpeed": "≈ 230 km/h",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "≈ 17 M$",
    "valueUSDM": 17,
    "rarity": 92,
    "rarityLabel": "16 exemplaires",
    "status": "existe",
    "people": [
      "Steve McQueen"
    ],
    "storyType": "célébrité",
    "tags": [
      "Browns Lane",
      "D-Type de route",
      "McQueen"
    ],
    "featured": true,
    "accent": "racing",
    "tagline": "La bête de piste que l'incendie a rendue immortelle",
    "pullQuote": "Il l'avait vendue, puis il s'est réveillé un matin sans elle ; alors il l'a rachetée, parce qu'on ne quitte pas un fauve qu'on a aimé.",
    "story": "Mars 1957, Coventry. Une nuit, l'atelier de Browns Lane s'embrase. Les flammes lèchent les carrosseries alignées comme des fauves endormis, et neuf D-Type promises à une seconde vie partent en fumée dans l'odeur âcre de l'aluminium fondu. Jaguar rêvait d'en transformer vingt-cinq en machines de route ; il n'en restera que seize. Seize survivantes arrachées au brasier, et c'est exactement ce qui fera leur légende.\n\nCar la XKSS n'est rien d'autre qu'une voiture de course à peine domptée, qu'on a contrainte à porter un pare-brise et un toit comme on passe une cravate à un loup. Sous le long capot frémit le six-cylindres XK de 3,4 litres, environ 250 chevaux capables de propulser cette chose hurlante jusqu'à près de 230 km/h. Rien d'une berline polie : un D-Type qui aurait appris l'adresse de votre maison, et qui gronderait devant votre porte au petit matin.\n\nIl fallait un homme assez fou pour l'aimer. Ce fut « le roi du cool », Steve McQueen. Il baptisa la sienne « Green Rat », ce vert sombre, ce museau bas, cette manière de filer dans les canyons de Los Angeles. Il l'aima d'un amour déraisonnable, au point de commettre l'erreur de la vendre, puis de la traquer pour la racheter, incapable de vivre sans le rugissement de ce moteur dans la nuque.\n\nAujourd'hui, l'une des voitures de route les plus rares au monde dort comme une relique. Le feu a tué ses sœurs ; il a fait d'elle une icône. Et quelque part, on jurerait l'entendre encore respirer.",
    "facts": [
      {
        "year": "1957",
        "label": "Naissance du D-Type de route"
      },
      {
        "year": "1957",
        "label": "Incendie de Browns Lane, neuf détruites"
      },
      {
        "year": "1957",
        "label": "Seize survivantes seulement produites"
      },
      {
        "year": "1958",
        "label": "Steve McQueen acquiert sa « Green Rat »"
      },
      {
        "year": "1969",
        "label": "McQueen la rachète après l'avoir vendue"
      }
    ],
    "image": "/cars/jaguar-xkss-steve-mcqueen.webp",
    "gallery": [
      "/cars/jaguar-xkss-steve-mcqueen-3.webp",
      "/cars/jaguar-xkss-steve-mcqueen-2.webp",
      "/cars/jaguar-xkss-steve-mcqueen-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "ferrari-275-gtb4-nart-spider",
      "cadillac-fleetwood-elvis",
      "jaguar-d-type"
    ]
  },
  {
    "slug": "aston-martin-db4-gt-zagato",
    "name": "Aston Martin DB4 GT Zagato",
    "shortName": "DB4 GT Zagato",
    "maker": "Aston Martin",
    "country": "Royaume-Uni",
    "countryCode": "GB",
    "flag": "🇬🇧",
    "era": "1960s",
    "yearStart": 1960,
    "yearEnd": 1963,
    "years": "1960–1963",
    "built": 19,
    "builtLabel": "19 exemplaires",
    "carrossier": "Zagato",
    "engine": "6 cyl. en ligne 3,7 L",
    "power": "≈ 314 ch",
    "topSpeed": "≈ 250 km/h",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "14,3 M$ (2015)",
    "valueUSDM": 14.3,
    "rarity": 90,
    "rarityLabel": "19 exemplaires",
    "status": "existe",
    "people": [],
    "storyType": "course",
    "tags": [
      "Zagato",
      "allégée",
      "GT de course"
    ],
    "featured": false,
    "accent": "racing",
    "tagline": "Le mariage anglo-italien que la course a sanctifié",
    "pullQuote": "Un coupé britannique habillé par des mains milanaises, taillé non pas pour rouler, mais pour fondre l'air devant lui à 250 km/h.",
    "story": "Milan, fin de l'hiver 1960. Dans l'atelier Zagato, un homme passe la paume sur une feuille d'aluminium battue à la main, et l'acier de Newport Pagnell disparaît sous une peau plus mince que tout ce que l'Angleterre osait imaginer. La DB4 GT était déjà une bête; Zagato vient de lui retirer chaque gramme superflu, de bomber ses ailes, de creuser sa calandre comme on creuse une orbite. Ce qui en sort n'est plus une Aston Martin. C'est une promesse de vitesse rendue charnelle.\n\nSous le capot allongé palpite un six cylindres en ligne de 3,7 litres, poussé à quelque 314 chevaux par une double allumage et trois carburateurs Weber affamés. L'aiguille file vers les 250 km/h sans frémir. Mais le vrai luxe de cette voiture, c'est son absence: pas de pare-chocs, pas de superflu, rien qui ne serve la course. Chaque courbe de la carrosserie a été dessinée pour fendre l'air, pas pour séduire les salons — et c'est précisément pour cela qu'elle bouleverse.\n\nLe destin, lui, fut cruel d'arithmétique. Aston Martin en prévoyait vingt-cinq; le marché, frileux, n'en réclama que dix-neuf. Dix-neuf carrosseries milanaises, dix-neuf cœurs anglais. Sur les circuits, elles affrontèrent les Ferrari 250 GT SWB sans jamais vraiment les vaincre, mais en gravant dans la mémoire des tribunes une silhouette qu'on n'oublie pas.\n\nUn demi-siècle plus tard, en 2015, l'un de ces dix-neuf passa sous le marteau pour 14,3 millions de dollars. « Le prix, murmurent les connaisseurs, d'une beauté qui n'avait jamais cherché à plaire. » La DB4 GT Zagato n'a pas survécu malgré sa rareté: elle est devenue immortelle à cause d'elle.",
    "facts": [
      {
        "year": "1960",
        "label": "Zagato habille la DB4 GT"
      },
      {
        "year": "1961",
        "label": "Débuts en course contre Ferrari"
      },
      {
        "year": "1963",
        "label": "Production close à 19 exemplaires"
      },
      {
        "year": "2015",
        "label": "Adjugée 14,3 M$ aux enchères"
      }
    ],
    "image": "/cars/aston-martin-db4-gt-zagato.webp",
    "gallery": [
      "/cars/aston-martin-db4-gt-zagato-3.webp",
      "/cars/aston-martin-db4-gt-zagato-2.webp",
      "/cars/aston-martin-db4-gt-zagato-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "aston-martin-dbr1",
      "ferrari-250-gto",
      "ford-gt40"
    ]
  },
  {
    "slug": "ferrari-250-gt-california-spider-swb",
    "name": "Ferrari 250 GT California Spider SWB",
    "shortName": "250 GT California Spider",
    "maker": "Ferrari",
    "country": "Italie",
    "countryCode": "IT",
    "flag": "🇮🇹",
    "era": "1960s",
    "yearStart": 1960,
    "yearEnd": 1963,
    "years": "1960–1963",
    "built": 56,
    "builtLabel": "≈ 56 (LWB + SWB)",
    "carrossier": "Scaglietti",
    "engine": "V12 3,0 L",
    "power": "≈ 280 ch",
    "topSpeed": "≈ 260 km/h",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "≈ 18 M$ (2016)",
    "valueUSDM": 18,
    "rarity": 83,
    "rarityLabel": "≈ 56 exemplaires",
    "status": "existe",
    "people": [
      "Ferris Bueller"
    ],
    "storyType": "cinéma",
    "tags": [
      "décapotable",
      "Ferris Bueller",
      "la plus désirable"
    ],
    "featured": false,
    "accent": "oxblood",
    "tagline": "La décapotable la plus désirée de la Création",
    "pullQuote": "Cinquante-six fois seulement, Maranello a osé décapsuler le ciel sur un V12 ; le reste du monde n'a eu droit qu'au rêve.",
    "story": "Il y a une scène que tout le monde connaît sans l'avoir vécue : un garage de banlieue, une housse qu'on soulève, et soudain l'oxblood profond d'une carrosserie qui semble respirer. Dans « La Folle Journée de Ferris Bueller », le jeune Ferris contemple la California Spider de son meilleur ami comme on contemple une chose interdite. « Elle est si belle », murmure-t-il, et le film entier ne fait que lui donner raison. La voiture n'y joue pas un rôle — elle EST le désir fait tôle.\n\nPour comprendre ce vertige, il faut remonter à la fin des années 1950, quand l'importateur Luigi Chinetti supplie Enzo Ferrari de bâtir une décapotable pour le soleil californien. Scaglietti taille alors une robe d'une sensualité presque indécente, tendue sur un châssis raccourci — le fameux « passo corto » — qui rend la SWB plus nerveuse, plus féline encore. Sous le long capot rugit le V12 3,0 litres de Colombo, près de 280 chevaux capables de lancer la bête vers 260 km/h, cheveux au vent.\n\nMais le vrai secret, c'est l'arithmétique. À peine cinquante-six exemplaires environ, toutes empattements confondus, ont quitté l'atelier de Modène. Chacun est un acte de foi, façonné au marteau et au regard. La rareté n'a pas été décrétée : elle a été vécue, une carrosserie après l'autre, jusqu'à ce qu'il ne reste plus qu'une poignée de survivantes dispersées sur la planète.\n\nEn 2016, l'inévitable s'est produit : une California Spider a franchi la barre des 18 millions de dollars sous le marteau. Le monde a appelé cela un record. Maranello, lui, n'a fait que sourire : on ne met pas de prix sur le « si belle » qu'un adolescent de cinéma a chuchoté pour l'éternité.",
    "facts": [
      {
        "year": "1957",
        "label": "Chinetti rêve une spider californienne"
      },
      {
        "year": "1960",
        "label": "Naissance de la version SWB, châssis court"
      },
      {
        "year": "1963",
        "label": "Fin de production, ≈ 56 exemplaires"
      },
      {
        "year": "1986",
        "label": "Vedette de « Ferris Bueller »"
      },
      {
        "year": "2016",
        "label": "Vente record autour de 18 M$"
      }
    ],
    "image": "/cars/ferrari-250-gt-california-spider-swb.webp",
    "gallery": [
      "/cars/ferrari-250-gt-california-spider-swb-3.webp",
      "/cars/ferrari-250-gt-california-spider-swb-2.webp",
      "/cars/ferrari-250-gt-california-spider-swb-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "aston-martin-db5-goldfinger",
      "ford-mustang-bullitt-mcqueen",
      "ferrari-250-gto"
    ]
  },
  {
    "slug": "jaguar-e-type-serie-1",
    "name": "Jaguar E-Type Série 1",
    "shortName": "E-Type Série 1",
    "maker": "Jaguar",
    "country": "Royaume-Uni",
    "countryCode": "GB",
    "flag": "🇬🇧",
    "era": "1960s",
    "yearStart": 1961,
    "yearEnd": 1968,
    "years": "1961–1968",
    "built": null,
    "builtLabel": "Série 1 (1961–1968)",
    "engine": "6 cyl. XK 3,8 / 4,2 L",
    "power": "≈ 265 ch",
    "topSpeed": "≈ 240 km/h",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "≈ 0,5 M$",
    "valueUSDM": 0.5,
    "rarity": 60,
    "rarityLabel": "Série de légende",
    "status": "existe",
    "people": [
      "Enzo Ferrari"
    ],
    "storyType": "design",
    "tags": [
      "la plus belle voiture",
      "ligne sensuelle",
      "capot interminable"
    ],
    "featured": false,
    "accent": "racing",
    "tagline": "Le capot interminable qui a fait taire Enzo Ferrari",
    "pullQuote": "Quand Ferrari lui-même s'incline et la baptise « la plus belle voiture jamais construite », on ne discute plus : on contemple.",
    "story": "Genève, mars 1961. La nuit tombe sur le Salon, et dans une rue mouillée, un ingénieur attend, le moteur chaud. Jaguar n'a pas assez de voitures pour les badauds : il faudra en faire venir une autre de Coventry, à tombeau ouvert, pour que la presse cesse de la réclamer. Quand le capot s'ouvre enfin sous les néons, un silence se fait. Personne n'avait encore vu une automobile respirer comme une créature vivante.\n\nTout, chez elle, est sculpté pour la vitesse autant que pour le désir. Sous ce capot qui n'en finit plus de s'étirer dort le six-cylindres XK, d'abord 3,8 puis 4,2 litres, quelque 265 chevaux capables de pousser l'aiguille vers les 240 km/h — un chiffre qui, à l'époque, relevait presque de la fable. Mais ce ne sont pas les chiffres qui retournent les estomacs. C'est la ligne : une coque qui semble avoir été modelée par le vent lui-même, des phares lovés sous verre comme des yeux mi-clos, une courbe de hanche qui fait rougir les carrossiers italiens.\n\nCar la légende, ici, porte un nom italien. On rapporte qu'Enzo Ferrari, le Commendatore, l'homme le plus jaloux de toute l'automobile, l'aurait regardée et lâché ces mots devenus sacrés : « la plus belle voiture jamais construite ». Venant de Maranello, c'était un aveu presque douloureux, l'hommage d'un rival à une beauté venue d'ailleurs.\n\nSoixante ans plus tard, la E-Type Série 1 n'a rien perdu de son insolence. Elle ne demande pas qu'on l'admire. Elle l'exige, capot tendu vers l'horizon, comme si la route entière lui appartenait encore.",
    "facts": [
      {
        "year": "1961",
        "label": "Révélation triomphale au Salon de Genève"
      },
      {
        "year": "1961",
        "label": "Six-cylindres XK 3,8 litres, 265 ch"
      },
      {
        "year": "1964",
        "label": "Passage au moteur 4,2 litres"
      },
      {
        "year": "1968",
        "label": "Fin de la Série 1, déjà légende"
      }
    ],
    "image": "/cars/jaguar-e-type-serie-1.webp",
    "gallery": [
      "/cars/jaguar-e-type-serie-1-3.webp",
      "/cars/jaguar-e-type-serie-1-2.webp",
      "/cars/jaguar-e-type-serie-1-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "ferrari-275-gtb4",
      "lamborghini-miura-p400",
      "bugatti-type-41-royale"
    ]
  },
  {
    "slug": "lincoln-continental-ss-100-x-jfk",
    "name": "Lincoln Continental « SS-100-X » de JFK",
    "shortName": "Lincoln SS-100-X",
    "maker": "Lincoln",
    "country": "États-Unis",
    "countryCode": "US",
    "flag": "🇺🇸",
    "era": "1960s",
    "yearStart": 1961,
    "yearEnd": 1961,
    "years": "1961",
    "built": 1,
    "builtLabel": "Pièce unique · limousine présidentielle",
    "engine": "V8 7,0 L",
    "power": "≈ 300 ch",
    "topSpeed": "≈ 190 km/h",
    "drivetrain": "Propulsion",
    "value": "Inestimable · Henry Ford Museum",
    "valueUSDM": null,
    "rarity": 95,
    "rarityLabel": "Pièce unique",
    "status": "existe",
    "people": [
      "John F. Kennedy",
      "JFK"
    ],
    "storyType": "tragédie",
    "tags": [
      "assassinat",
      "Dallas 1963",
      "blindée puis réutilisée"
    ],
    "featured": false,
    "accent": "steel",
    "tagline": "La décapotable bleu nuit qui a roulé dans l'Histoire et le sang",
    "pullQuote": "On l'a lavée, blindée, repeinte et renvoyée au front : la seule voiture du monde qui a survécu à l'homme qu'elle transportait.",
    "story": "Dallas, 22 novembre 1963, 12 h 30. Le soleil du Texas frappe la carrosserie bleu nuit comme sur un miroir. La capote est baissée — on a voulu que la foule voie le jeune président. Sept mètres de Lincoln Continental glissent dans Dealey Plaza, moteur V8 de sept litres à peine murmurant, et puis le monde se fige. Trois détonations. La voiture la plus surveillée de la planète devient, en six secondes, la scène de crime la plus célèbre du siècle.\n\nElle s'appelait « SS-100-X », nom de code froid pour une bête sublime. Sortie en 1961 d'un châssis Lincoln puis allongée, retravaillée et rallongée encore par le carrossier Hess & Eisenhardt, elle offrait des marchepieds pour les agents, des poignées de maintien, une banquette arrière qui s'élevait sur commande hydraulique pour exhiber l'homme. Tout, dans cette limousine, avait été pensé pour montrer John F. Kennedy au monde. Rien n'avait été pensé pour le protéger.\n\nVoici l'inconcevable : on ne l'a pas détruite. On ne l'a pas enterrée avec le deuil. On l'a renvoyée à Detroit, on a gratté le bleu pour un noir d'enterrement, on l'a coiffée d'un toit fixe blindé, doublée d'acier et de verre pare-balles. La voiture du martyre est redevenue voiture de travail. Johnson, Nixon, Ford : chacun a posé son poids sur cette même banquette, jusqu'en 1977.\n\nAujourd'hui, elle dort sous les lumières tamisées du Henry Ford Museum, à Dearborn. Les visiteurs s'approchent, baissent la voix sans qu'on le leur demande. Devant cette carrosserie qui a tout vu, on ne regarde pas une automobile. On regarde une relique qui a survécu à son propre passager.",
    "facts": [
      {
        "year": "1961",
        "label": "Châssis Lincoln transformé par Hess & Eisenhardt"
      },
      {
        "year": "1963",
        "label": "Assassinat de JFK à Dallas"
      },
      {
        "year": "1964",
        "label": "Blindée et coiffée d'un toit fixe"
      },
      {
        "year": "1977",
        "label": "Retrait du service présidentiel"
      },
      {
        "year": "1978",
        "label": "Exposée au Henry Ford Museum"
      }
    ],
    "image": "/cars/lincoln-continental-ss-100-x-jfk.webp",
    "gallery": [
      "/cars/lincoln-continental-ss-100-x-jfk-3.webp",
      "/cars/lincoln-continental-ss-100-x-jfk-2.webp",
      "/cars/lincoln-continental-ss-100-x-jfk-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "ford-v8-model-40-bonnie-clyde",
      "porsche-550-spyder-james-dean",
      "aston-martin-db4-gt-zagato"
    ]
  },
  {
    "slug": "ferrari-250-gto",
    "name": "Ferrari 250 GTO",
    "shortName": "250 GTO",
    "maker": "Ferrari",
    "country": "Italie",
    "countryCode": "IT",
    "flag": "🇮🇹",
    "era": "1960s",
    "yearStart": 1962,
    "yearEnd": 1964,
    "years": "1962–1964",
    "built": 36,
    "builtLabel": "36 exemplaires",
    "engine": "V12 3,0 L Tipo 168",
    "power": "≈ 300 ch",
    "topSpeed": "≈ 280 km/h",
    "transmission": "Manuelle 5 rapports",
    "drivetrain": "Propulsion",
    "value": "Jusqu’à ≈ 70 M$ (privé) · 51,7 M$ aux enchères",
    "valueUSDM": 70,
    "rarity": 98,
    "rarityLabel": "36 exemplaires",
    "status": "existe",
    "people": [],
    "storyType": "course",
    "tags": [
      "Saint-Graal",
      "la plus chère",
      "FIA GT"
    ],
    "featured": true,
    "accent": "oxblood",
    "tagline": "Le Saint-Graal rouge sang que personne ne possède vraiment",
    "pullQuote": "Trente-six fois la perfection a quitté Maranello, et depuis, le monde entier retient son souffle chaque fois que l’une d’elles passe.",
    "story": "Il y a ce bruit, d’abord. Avant la silhouette, avant la robe rouge tendue sur les hanches comme une peau, il y a le V12 qui s’éveille — un cri métallique, aigu, presque indécent, qui monte des entrailles de Maranello et vous traverse la cage thoracique. La 250 GTO ne démarre pas : elle inspire. Et quand elle s’élance, les trois litres du Tipo 168 livrent leurs trois cents chevaux dans une plainte si pure qu’on jurerait entendre chanter le métal lui-même.\n\nDe 1962 à 1964, Ferrari n’en a façonné que trente-six. Pas une de plus. Conçue pour dompter la catégorie GT de la FIA, elle était une arme déguisée en sculpture — chaque carrosserie battue à la main, chaque courbe dessinée par le vent autant que par l’orgueil. Aucune n’est tout à fait identique à sa sœur. On ne produisait pas la GTO ; on la mettait au monde, une par une, comme on confie un secret.\n\nPuis le temps a fait son œuvre, et le mythe a dévoré la machine. Ce qui fut une voiture de course est devenu le Saint-Graal absolu de la collection, l’objet que les milliardaires se murmurent à l’oreille. En 2023, un exemplaire est tombé sous le marteau pour 51,7 millions de dollars ; en privé, on parle de transactions frôlant les 70 millions. Aucune automobile de série au monde ne s’est jamais vendue aussi cher.\n\nMais l’argent n’explique rien. Devant une 250 GTO, on ne pense pas au prix. On pense qu’il existe, quelque part, trente-six fragments de perfection qui roulent encore — et qu’aucun musée, aucune voûte, aucune fortune ne pourra jamais vraiment « posséder » ce frisson-là.",
    "facts": [
      {
        "year": "1962",
        "label": "Naissance de la 250 GTO"
      },
      {
        "year": "1964",
        "label": "Fin de production, 36 exemplaires"
      },
      {
        "year": "2018",
        "label": "Record privé de 70 M$"
      },
      {
        "year": "2023",
        "label": "51,7 M$ aux enchères"
      }
    ],
    "image": "/cars/ferrari-250-gto.webp",
    "gallery": [
      "/cars/ferrari-250-gto-3.webp",
      "/cars/ferrari-250-gto-2.webp",
      "/cars/ferrari-250-gto-4.webp"
    ],
    "turntable": [
      "/cars/ferrari-250-gto-t1.webp",
      "/cars/ferrari-250-gto-t2.webp",
      "/cars/ferrari-250-gto-t3.webp",
      "/cars/ferrari-250-gto-t4.webp",
      "/cars/ferrari-250-gto-t5.webp",
      "/cars/ferrari-250-gto-t6.webp",
      "/cars/ferrari-250-gto-t7.webp",
      "/cars/ferrari-250-gto-t8.webp"
    ],
    "video360": "/cars/360/ferrari-250-gto.mp4",
    "relatedSlugs": [
      "ferrari-250-testa-rossa",
      "aston-martin-db4-gt-zagato",
      "ford-gt40"
    ]
  },
  {
    "slug": "shelby-cobra-csx2000",
    "name": "Shelby Cobra « CSX2000 » — la première Cobra",
    "shortName": "Cobra CSX2000",
    "maker": "Shelby",
    "country": "États-Unis",
    "countryCode": "US",
    "flag": "🇺🇸",
    "era": "1960s",
    "yearStart": 1962,
    "yearEnd": 1962,
    "years": "1962",
    "built": 1,
    "builtLabel": "Pièce unique · le prototype de Carroll Shelby",
    "engine": "V8 Ford 4,3 L",
    "power": "≈ 260 ch",
    "topSpeed": "≈ 250 km/h",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "13,75 M$ (2016) — record américain",
    "valueUSDM": 13.75,
    "rarity": 97,
    "rarityLabel": "Pièce unique",
    "status": "existe",
    "people": [
      "Carroll Shelby"
    ],
    "storyType": "célébrité",
    "tags": [
      "genèse",
      "repeinte chaque semaine",
      "châssis AC"
    ],
    "featured": true,
    "accent": "ocre",
    "tagline": "Le serpent originel, né d'un bluff et d'un V8 volé au tonnerre",
    "pullQuote": "Une seule existait, mais Shelby la repeignait chaque lundi pour que l'Amérique entière croie à une armée de serpents.",
    "story": "Un ancien éleveur de poulets texan, le souffle court à cause d'un cœur fragile, glisse un V8 Ford brut dans la carcasse délicate d'un roadster anglais. La scène a quelque chose d'une greffe interdite : la finesse d'un châssis AC, fabriqué à la main de l'autre côté de l'Atlantique, recevant tout à coup le grondement de 4,3 litres de fonte américaine. Carroll Shelby n'a pas dessiné une voiture ce jour-là. Il a marié deux mondes qui n'auraient jamais dû se rencontrer, et le résultat a mordu.\n\nCe châssis-là porte un nom de série, « CSX2000 », et c'est le tout premier. Le prototype. Celui que Shelby a assemblé de ses propres mains, sans usine, sans fortune, sans rien d'autre qu'une idée et un culot monumental. Car la légende vit dans le détail : il n'en existait qu'une. Une seule. Alors, chaque semaine, avant qu'un journaliste ne vienne la photographier, Shelby la faisait repeindre d'une couleur différente. Rouge un lundi, bleu nuit le suivant, crème ensuite. L'Amérique a cru voir défiler une meute. Elle ne contemplait toujours que le même serpent, maquillé, multiplié par la ruse.\n\nLe bluff a tenu. Les commandes sont tombées, l'argent a suivi, et la Cobra est devenue le cauchemar des Ferrari sur les circuits du monde. Mais celle-ci, la matrice, l'originelle, Shelby ne l'a jamais lâchée. Il l'a gardée toute sa vie, comme on garde la première lettre d'un amour qui a tout changé.\n\nEn 2016, longtemps après la mort de son créateur, « CSX2000 » a traversé la salle des enchères et s'est vendue 13,75 millions de dollars — record absolu pour une automobile américaine. Le prix d'un mensonge devenu vérité.",
    "facts": [
      {
        "year": "1962",
        "label": "Shelby assemble le prototype à la main"
      },
      {
        "year": "1962",
        "label": "Repeinte chaque semaine pour tromper la presse"
      },
      {
        "year": "1963",
        "label": "La Cobra terrasse les Ferrari en course"
      },
      {
        "year": "2012",
        "label": "Mort de Carroll Shelby, gardien fidèle"
      },
      {
        "year": "2016",
        "label": "Vendue 13,75 M$, record américain"
      }
    ],
    "image": "/cars/shelby-cobra-csx2000.webp",
    "gallery": [
      "/cars/shelby-cobra-csx2000-3.webp",
      "/cars/shelby-cobra-csx2000-2.webp",
      "/cars/shelby-cobra-csx2000-4.webp"
    ],
    "turntable": [
      "/cars/shelby-cobra-csx2000-t1.webp",
      "/cars/shelby-cobra-csx2000-t2.webp",
      "/cars/shelby-cobra-csx2000-t3.webp",
      "/cars/shelby-cobra-csx2000-t4.webp",
      "/cars/shelby-cobra-csx2000-t5.webp",
      "/cars/shelby-cobra-csx2000-t6.webp",
      "/cars/shelby-cobra-csx2000-t7.webp"
    ],
    "video360": "/cars/360/shelby-cobra-csx2000.mp4",
    "relatedSlugs": [
      "shelby-cobra-daytona-coupe",
      "ford-gt40",
      "ferrari-275-gtb4-nart-spider"
    ]
  },
  {
    "slug": "aston-martin-db5-goldfinger",
    "name": "Aston Martin DB5 « Goldfinger »",
    "shortName": "DB5 Goldfinger",
    "maker": "Aston Martin",
    "country": "Royaume-Uni",
    "countryCode": "GB",
    "flag": "🇬🇧",
    "era": "1960s",
    "yearStart": 1963,
    "yearEnd": 1965,
    "years": "1963–1965",
    "built": 1059,
    "builtLabel": "≈ 1 059 exemplaires",
    "engine": "6 cyl. en ligne 4,0 L",
    "power": "282 ch",
    "topSpeed": "≈ 230 km/h",
    "transmission": "Manuelle 5 rapports",
    "drivetrain": "Propulsion",
    "value": "≈ 6,4 M$ (exemplaire du film)",
    "valueUSDM": 6.4,
    "rarity": 75,
    "rarityLabel": "≈ 1 059 exemplaires",
    "status": "existe",
    "people": [
      "James Bond",
      "Sean Connery"
    ],
    "storyType": "cinéma",
    "tags": [
      "James Bond",
      "gadgets",
      "icône culturelle"
    ],
    "featured": true,
    "accent": "steel",
    "tagline": "La voiture qui a appris à l'élégance à tuer",
    "pullQuote": "Six cylindres murmurant comme une confidence, une carrosserie d'argent taillée pour la fuite : c'est l'instant où le cinéma a choisi sa monture éternelle.",
    "story": "Pinewood Studios, 1964. Sur le plateau, une silhouette de métal argenté retient la lumière comme une lame retient le tranchant. Sean Connery glisse derrière le volant, la caméra tourne, et le monde entier va apprendre le nom d'une voiture anglaise qu'il ne prononcera plus jamais sans frisson. La DB5 n'entre pas dans « Goldfinger » : elle y règne.\n\nSous le long capot battait un six-cylindres en ligne de quatre litres, 282 chevaux d'acier policé propulsant ce coupé de gentleman vers les 230 km/h — une vélocité qui, dans le silence feutré de l'habitacle de cuir, ressemblait moins à de la vitesse qu'à de la prédation. Aston Martin n'en assembla qu'environ 1 059 exemplaires, chacun martelé à la main dans les ateliers de Newport Pagnell, chacun une promesse de luxe et de violence retenue. Mais la voiture du film, elle, cachait davantage : sièges éjectables, plaques pivotantes, mitrailleuses tapies derrière les phares. L'ingénierie britannique, déjà somptueuse, s'était mise à mentir avec un sourire.\n\nCe mariage du raffinement et de l'arme fit basculer le destin de la marque. Du jour au lendemain, posséder une DB5 n'était plus acheter une automobile : c'était endosser un fantasme, celui d'un homme « qui savait à la fois nouer un smoking et désamorcer une bombe ». L'argent steel de sa robe devint la couleur même de l'élégance dangereuse.\n\nAujourd'hui, l'exemplaire du tournage s'arrache autour de 6,4 millions de dollars — non pour ses chevaux, mais pour ce qu'il transporte encore : le parfum du cinéma, la mémoire d'une époque où une simple voiture pouvait promettre que l'on vivrait, au moins une fois, deux fois plus intensément que les autres.",
    "facts": [
      {
        "year": "1963",
        "label": "Aston Martin dévoile la DB5"
      },
      {
        "year": "1964",
        "label": "Vedette absolue de « Goldfinger »"
      },
      {
        "year": "1965",
        "label": "Fin de production, ≈ 1 059 exemplaires"
      },
      {
        "year": "2019",
        "label": "Exemplaire du film adjugé des millions"
      }
    ],
    "image": "/cars/aston-martin-db5-goldfinger.webp",
    "gallery": [
      "/cars/aston-martin-db5-goldfinger-3.webp",
      "/cars/aston-martin-db5-goldfinger-2.webp",
      "/cars/aston-martin-db5-goldfinger-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "ferrari-250-gt-california-spider-swb",
      "ford-mustang-bullitt-mcqueen",
      "aston-martin-db4-gt-zagato"
    ]
  },
  {
    "slug": "ford-gt40",
    "name": "Ford GT40",
    "shortName": "Ford GT40",
    "maker": "Ford",
    "country": "États-Unis / Royaume-Uni",
    "countryCode": "US",
    "flag": "🇺🇸",
    "era": "1960s",
    "yearStart": 1964,
    "yearEnd": 1969,
    "years": "1964–1969",
    "built": 105,
    "builtLabel": "≈ 105 exemplaires",
    "engine": "V8 4,7 à 7,0 L",
    "power": "≈ 485 ch",
    "topSpeed": "≈ 320 km/h",
    "transmission": "Manuelle 5 rapports",
    "drivetrain": "Moteur central, propulsion",
    "value": "≈ 7 à 11 M$",
    "valueUSDM": 11,
    "rarity": 82,
    "rarityLabel": "≈ 105 exemplaires",
    "status": "existe",
    "people": [
      "Henry Ford II",
      "Ken Miles",
      "Carroll Shelby"
    ],
    "storyType": "course",
    "tags": [
      "quatre Le Mans",
      "Ford v Ferrari",
      "revanche"
    ],
    "featured": false,
    "accent": "racing",
    "tagline": "La revanche américaine taillée pour humilier Ferrari",
    "pullQuote": "On ne l'a pas dessinée pour gagner une course : on l'a forgée pour briser un homme, et l'Amérique a tenu parole quatre fois.",
    "story": "Il est trois heures du matin sur le circuit de la Sarthe, et la pluie tombe en aiguilles dans les phares. Une silhouette basse, si basse qu'un homme debout lui dépasse le toit, fend la nuit dans un hurlement de V8 qui fait trembler les tribunes endormies. Quarante pouces du sol au sommet — quarante, « forty » — et tout est dit dans ce chiffre cousu au flanc d'une légende : la GT40 ne roule pas, elle rampe sur l'asphalte comme un fauve qui a flairé le sang.\n\nLe sang, justement, c'était celui d'une vengeance. Henry Ford II avait voulu acheter Ferrari ; Enzo l'avait éconduit avec le mépris d'un prince pour un marchand. Alors le marchand a sorti son chéquier et juré d'écraser le prince sur ses propres terres. De ce dépit est née une bête née des deux côtés de l'Atlantique : châssis anglais, fureur américaine, un V8 qui passa de 4,7 à 7,0 litres comme on aiguise une lame. Carroll Shelby fut le forgeron, Ken Miles l'âme — ce pilote rugueux qui parlait à la mécanique comme à un cheval nerveux et qui, en 1966, vit la victoire lui filer entre les doigts dans une arrivée groupée orchestrée par la direction.\n\nMais la machine, elle, n'oublia rien. Quatre fois de suite, de 1966 à 1969, elle franchit la ligne du Mans en tête, planta la bannière étoilée dans le jardin secret de l'Italie et fit de la défaite d'un homme la gloire d'une nation.\n\nÀ peine cent cinq exemplaires existent. Les croiser, c'est entendre encore, sous le silence des musées, le grondement d'une revanche qui n'en finit pas de rouler.",
    "facts": [
      {
        "year": "1963",
        "label": "Enzo Ferrari éconduit Henry Ford II"
      },
      {
        "year": "1964",
        "label": "Naissance de la GT40 anglo-américaine"
      },
      {
        "year": "1966",
        "label": "Premier triomphe au Mans, arrivée groupée"
      },
      {
        "year": "1969",
        "label": "Quatrième victoire consécutive au Mans"
      }
    ],
    "image": "/cars/ford-gt40.webp",
    "gallery": [
      "/cars/ford-gt40-3.webp",
      "/cars/ford-gt40-2.webp",
      "/cars/ford-gt40-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "shelby-cobra-daytona-coupe",
      "aston-martin-dbr1",
      "shelby-cobra-csx2000"
    ]
  },
  {
    "slug": "shelby-cobra-daytona-coupe",
    "name": "Shelby Cobra Daytona Coupe",
    "shortName": "Cobra Daytona Coupe",
    "maker": "Shelby",
    "country": "États-Unis",
    "countryCode": "US",
    "flag": "🇺🇸",
    "era": "1960s",
    "yearStart": 1964,
    "yearEnd": 1965,
    "years": "1964–1965",
    "built": 6,
    "builtLabel": "6 exemplaires",
    "engine": "V8 Ford 4,7 L",
    "power": "≈ 390 ch",
    "topSpeed": "> 305 km/h",
    "acceleration": "0–100 km/h en ≈ 4,4 s",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "≈ 20 à 40 M$",
    "valueUSDM": 30,
    "rarity": 94,
    "rarityLabel": "6 exemplaires",
    "status": "existe",
    "people": [
      "Carroll Shelby"
    ],
    "storyType": "course",
    "tags": [
      "champion du monde FIA",
      "registre historique",
      "aérodynamique"
    ],
    "featured": false,
    "accent": "racing",
    "tagline": "L'Américaine qui a humilié Ferrari sur son propre asphalte",
    "pullQuote": "Six coupés taillés pour une seule chose : aller chercher la couronne du monde dans la cour des dieux européens et la ramener à Los Angeles.",
    "story": "La nuit tombe sur la Sarthe et la longue ligne droite des Hunaudières s'étire comme un ruban noir. Au loin, un grondement monte, rauque, charnu, un grondement qui n'a rien d'européen. Surgit alors une silhouette basse, le dos arqué, la queue tronquée net comme d'un coup de couteau : la Cobra Daytona déchire l'air à plus de 305 km/h, et les tribunes comprennent qu'une chose impensable est en train de naître.\n\nTout commence par une obsession. Carroll Shelby, ancien éleveur de poules devenu coureur, refuse de voir ses roadsters Cobra se faire dévorer par les Ferrari dans les lignes droites. Le roadster est brutal mais brouillon, une brique lancée contre le vent. Il faut une carrosserie. Le jeune Peter Brock dessine alors un coupé aux flancs tendus, au pavillon fuyant, à l'arrière coupé selon les lois sévères de Kamm. Sous cette robe d'aluminium battu à la main palpite le V8 Ford de 4,7 litres, près de 390 chevaux, capable d'arracher le 0–100 en à peine 4,4 secondes. Six exemplaires seulement verront le jour. Six.\n\nEn 1965, l'impensable se confirme. Shelby American devient le premier constructeur américain sacré champion du monde FIA des grands tourismes, terrassant Ferrari sur le terrain même de sa légende. L'Italie ne s'en remettra pas tout de suite.\n\nL'un de ces coupés, le châssis CSX2287, deviendra plus tard la toute première automobile inscrite au National Historic Vehicle Register, sacrée patrimoine vivant d'une nation. Aujourd'hui, ces survivantes valent de 20 à 40 millions. Mais leur véritable prix se mesure ailleurs : dans le souvenir de cette nuit où une fille de Los Angeles est venue, dans le rugissement, voler la couronne aux dieux du Vieux Continent.",
    "facts": [
      {
        "year": "1964",
        "label": "Peter Brock dessine le coupé Kamm"
      },
      {
        "year": "1964",
        "label": "Premières victoires face aux Ferrari"
      },
      {
        "year": "1965",
        "label": "Premier titre mondial FIA américain"
      },
      {
        "year": "2014",
        "label": "CSX2287 entre au registre historique"
      }
    ],
    "image": "/cars/shelby-cobra-daytona-coupe.webp",
    "gallery": [
      "/cars/shelby-cobra-daytona-coupe-3.webp",
      "/cars/shelby-cobra-daytona-coupe-2.webp",
      "/cars/shelby-cobra-daytona-coupe-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "ford-gt40",
      "shelby-cobra-csx2000",
      "aston-martin-dbr1"
    ]
  },
  {
    "slug": "ferrari-275-gtb4",
    "name": "Ferrari 275 GTB/4",
    "shortName": "275 GTB/4",
    "maker": "Ferrari",
    "country": "Italie",
    "countryCode": "IT",
    "flag": "🇮🇹",
    "era": "1960s",
    "yearStart": 1966,
    "yearEnd": 1968,
    "years": "1966–1968",
    "built": 330,
    "builtLabel": "≈ 330 exemplaires",
    "engine": "V12 3,3 L double ACT",
    "power": "≈ 300 ch",
    "topSpeed": "≈ 270 km/h",
    "transmission": "Manuelle 5 rapports",
    "drivetrain": "Transaxle, propulsion",
    "value": "≈ 3 M$",
    "valueUSDM": 3.5,
    "rarity": 78,
    "rarityLabel": "≈ 330 exemplaires",
    "status": "existe",
    "people": [],
    "storyType": "design",
    "tags": [
      "double arbre à cames",
      "transaxle",
      "gran turismo"
    ],
    "featured": false,
    "accent": "oxblood",
    "tagline": "La berlinette qui a appris au V12 à chanter deux fois plus haut",
    "pullQuote": "Quatre arbres à cames, douze cylindres et une carrosserie taillée comme un coup de couteau : c'est ainsi qu'on dessine le désir à Maranello.",
    "story": "Il y a cette photo, quelque part dans les archives de Pininfarina : une carrosserie nue, encore couleur d'aluminium brut, posée sur des tréteaux dans un atelier de Grugliasco. Le museau s'étire, long, bas, presque indécent, et le toit fuit vers une queue tronquée comme si la voiture avait été dessinée par le vent lui-même. On ne sait pas encore que ce profil deviendra l'un des plus copiés du siècle. On sait seulement qu'il fait taire ceux qui entrent dans la pièce.\n\nSous cette robe, Maranello cachait une révolution discrète. Jusqu'alors, les V12 de route d'Enzo Ferrari se contentaient d'un seul arbre à cames par rangée de cylindres — assez pour gronder, pas assez pour hurler. La 275 GTB/4 fut la PREMIÈRE Ferrari de route à recevoir le double arbre à cames en tête, quatre au total, hérités directement de la piste. Ces 3,3 litres réveillés crachaient près de « 300 chevaux » et lançaient la berlinette vers les 270 km/h, dans un crescendo métallique que les ingénieurs eux-mêmes décrivaient comme une voix.\n\nL'autre secret se trouvait derrière le conducteur. La boîte de vitesses, désolidarisée du moteur, formait un transaxle accolé au pont arrière — un équilibre de funambule qui répartissait la masse comme on dispose les contrepoids d'une balance d'orfèvre. Conduire une 275 GTB/4, c'était sentir la voiture pivoter autour de ses propres reins.\n\nMaranello n'en construisit qu'environ 330. Trois cent trente sculptures roulantes, chacune assemblée à la main, chacune désormais traquée comme une relique. Steve McQueen en posséda une, jaune, qu'il conduisit comme on porte une arme. Aujourd'hui, quand l'une d'elles passe sous le marteau, le silence de la salle vaut tous les applaudissements : on n'achète pas une voiture, on rachète un frisson.",
    "facts": [
      {
        "year": "1966",
        "label": "Présentation au Salon de Paris"
      },
      {
        "year": "1966",
        "label": "Première Ferrari de route à double ACT"
      },
      {
        "year": "1968",
        "label": "Fin de production, ≈ 330 exemplaires"
      },
      {
        "year": "2017",
        "label": "Une berlinette adjugée plusieurs millions"
      }
    ],
    "image": "/cars/ferrari-275-gtb4.webp",
    "gallery": [
      "/cars/ferrari-275-gtb4-3.webp",
      "/cars/ferrari-275-gtb4-2.webp",
      "/cars/ferrari-275-gtb4-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "jaguar-e-type-serie-1",
      "lamborghini-miura-p400",
      "ferrari-250-gt-california-spider-swb"
    ]
  },
  {
    "slug": "lamborghini-miura-p400",
    "name": "Lamborghini Miura P400",
    "shortName": "Miura P400",
    "maker": "Lamborghini",
    "country": "Italie",
    "countryCode": "IT",
    "flag": "🇮🇹",
    "era": "1960s",
    "yearStart": 1966,
    "yearEnd": 1973,
    "years": "1966–1973",
    "built": 764,
    "builtLabel": "≈ 764 exemplaires",
    "designer": "Marcello Gandini",
    "engine": "V12 3,9 L transversal central",
    "power": "≈ 350 ch",
    "topSpeed": "≈ 280 km/h",
    "transmission": "Manuelle 5 rapports",
    "drivetrain": "Moteur central, propulsion",
    "value": "≈ 1,5 à 3 M$",
    "valueUSDM": 3,
    "rarity": 74,
    "rarityLabel": "≈ 764 exemplaires",
    "status": "existe",
    "people": [
      "Marcello Gandini"
    ],
    "storyType": "design",
    "tags": [
      "première supercar",
      "moteur central",
      "The Italian Job"
    ],
    "featured": false,
    "accent": "ocre",
    "tagline": "La première bête à porter son cœur derrière les épaules",
    "pullQuote": "Avant la Miura, une voiture rapide était une chose ; après elle, c'était une promesse de vertige, basse comme un fauve à l'affût.",
    "story": "Un col de montagne, à l'aube. Une silhouette orange brûlé file vers le tunnel, le V12 hurlant entre les parois de roc, et déjà l'écran de « The Italian Job » a tout dit : 1969, la Miura ouvre le film comme on ouvre une artère. Quelques secondes de pur désir, et le mythe est scellé.\n\nPourtant, rien ne destinait Ferruccio Lamborghini, fabricant de tracteurs vexé par Enzo Ferrari, à enfanter pareille créature. Ses ingénieurs, en cachette, presque pour le sport, couchèrent un V12 de 3,9 litres en travers du châssis, juste derrière les sièges. Personne n'avait osé : le moteur central, jusqu'alors réservé aux voitures de course, devenait soudain promesse de route. Quelque trois cent cinquante chevaux logés dans le creux des reins, et la première supercar du monde respirait.\n\nMais il fallait un corps à cette audace. Marcello Gandini, jeune dessinateur chez Bertone, le sculpta bas, félin, paupières de phares mi-closes comme un regard alangui. La Miura ne roulait pas : elle rampait vers vous. Lancée au Salon de Genève en 1966, elle laissa la planète automobile bouche bée, incapable de nommer ce qu'elle voyait. On parlait déjà de « la plus belle voiture jamais conçue ».\n\nSept ans, à peine sept cent soixante-quatre exemplaires, puis le silence. La Miura disparut sans héritière directe, trop pure pour durer. Mais chaque supercar née depuis — moteur dans le dos, ligne au ras du bitume — porte sa marque comme une cicatrice. Elle fut la première à comprendre une chose terrible et magnifique : « la vitesse pouvait être un péché que l'on désire commettre. »",
    "facts": [
      {
        "year": "1966",
        "label": "Révélée au Salon de Genève"
      },
      {
        "year": "1966",
        "label": "Première supercar à moteur central"
      },
      {
        "year": "1969",
        "label": "Ouvre « The Italian Job »"
      },
      {
        "year": "1973",
        "label": "Fin de production, 764 exemplaires"
      }
    ],
    "image": "/cars/lamborghini-miura-p400.webp",
    "gallery": [
      "/cars/lamborghini-miura-p400-3.webp",
      "/cars/lamborghini-miura-p400-2.webp",
      "/cars/lamborghini-miura-p400-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "jaguar-e-type-serie-1",
      "ferrari-275-gtb4",
      "bugatti-type-41-royale"
    ]
  },
  {
    "slug": "ferrari-275-gtb4-nart-spider",
    "name": "Ferrari 275 GTB/4 NART Spider",
    "shortName": "275 NART Spider",
    "maker": "Ferrari",
    "country": "Italie",
    "countryCode": "IT",
    "flag": "🇮🇹",
    "era": "1960s",
    "yearStart": 1967,
    "yearEnd": 1967,
    "years": "1967",
    "built": 10,
    "builtLabel": "10 exemplaires (commande NART · Luigi Chinetti)",
    "engine": "V12 3,3 L double ACT",
    "power": "≈ 300 ch",
    "topSpeed": "≈ 270 km/h",
    "transmission": "Manuelle 5 rapports",
    "drivetrain": "Transaxle, propulsion",
    "value": "27,5 M$ (2013)",
    "valueUSDM": 27.5,
    "rarity": 96,
    "rarityLabel": "10 exemplaires",
    "status": "existe",
    "people": [
      "Steve McQueen",
      "Luigi Chinetti"
    ],
    "storyType": "célébrité",
    "tags": [
      "NART",
      "décapotable la plus convoitée",
      "McQueen"
    ],
    "featured": true,
    "accent": "oxblood",
    "tagline": "La décapotable que dix hommes seulement ont pu posséder",
    "pullQuote": "Dix carrosseries ouvertes au ciel, un V12 qui chante en italien, et le visage de Steve McQueen brûlé par le soleil de Californie.",
    "story": "Imaginez la Côte d'Azur au crépuscule, le bitume encore tiède, et ce souffle rauque qui monte de la route avant même qu'on aperçoive la voiture. Quand elle surgit enfin, capote rabattue, la lumière glisse sur sa hanche comme sur une épaule nue. C'est une Ferrari, mais une Ferrari qu'on ne croisera jamais deux fois dans une vie : la 275 GTB/4 NART Spider, dix exemplaires arrachés à l'usine, pas un de plus.\n\nL'histoire commence à New York, dans l'imagination d'un homme têtu. Luigi Chinetti, l'importateur américain de Ferrari et fondateur de l'écurie NART, supplie Maranello de décapiter le coupé 275 GTB/4 pour séduire ses riches clients. Enzo Ferrari, méfiant, n'en accordera que dix. Sous le long capot bat le cœur de la maison : un V12 de 3,3 litres à double arbre à cames en tête, près de 300 chevaux qui s'étirent jusqu'à frôler les 270 km/h. Mais la NART Spider ne se réduit pas à ses chiffres ; elle est la rareté faite chair, le luxe de l'inutile poussé à son sommet.\n\nPuis vient le visage qui scellera la légende. Steve McQueen, l'homme le plus froidement désirable d'Hollywood, en commande une, et la conduit comme on porte un défi. La voiture et l'acteur deviennent le même mythe : indomptables, solaires, intouchables.\n\nEn 2013, l'une d'elles traverse la salle des enchères et tombe sous le marteau à 27,5 millions de dollars. La foule retient son souffle. « Ce n'est plus une automobile, murmure-t-on, c'est une relique. » Dix carrosseries pour l'éternité, et le frisson, lui, ne s'est jamais éteint.",
    "facts": [
      {
        "year": "1967",
        "label": "Chinetti obtient dix Spider de Maranello"
      },
      {
        "year": "1967",
        "label": "Le V12 3,3 L atteint 300 ch"
      },
      {
        "year": "1967",
        "label": "Steve McQueen acquiert son exemplaire"
      },
      {
        "year": "2013",
        "label": "Vente record à 27,5 M$"
      }
    ],
    "image": "/cars/ferrari-275-gtb4-nart-spider.webp",
    "gallery": [
      "/cars/ferrari-275-gtb4-nart-spider-3.webp",
      "/cars/ferrari-275-gtb4-nart-spider-2.webp",
      "/cars/ferrari-275-gtb4-nart-spider-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "jaguar-xkss-steve-mcqueen",
      "ford-mustang-bullitt-mcqueen",
      "porsche-917k"
    ]
  },
  {
    "slug": "ford-mustang-bullitt-mcqueen",
    "name": "Ford Mustang GT 390 « Bullitt » de Steve McQueen",
    "shortName": "Mustang Bullitt",
    "maker": "Ford",
    "country": "États-Unis",
    "countryCode": "US",
    "flag": "🇺🇸",
    "era": "1960s",
    "yearStart": 1968,
    "yearEnd": 1968,
    "years": "1968",
    "built": 1,
    "builtLabel": "La « hero car » du film (exemplaire original)",
    "engine": "V8 6,4 L (390 ci)",
    "power": "≈ 325 ch",
    "topSpeed": "≈ 200 km/h",
    "transmission": "Manuelle 4 rapports",
    "drivetrain": "Propulsion",
    "value": "3,74 M$ (2020) — Mustang la plus chère",
    "valueUSDM": 3.74,
    "rarity": 88,
    "rarityLabel": "Hero car unique",
    "status": "existe",
    "people": [
      "Steve McQueen"
    ],
    "storyType": "cinéma",
    "tags": [
      "course-poursuite",
      "San Francisco",
      "disparue puis retrouvée"
    ],
    "featured": true,
    "accent": "racing",
    "tagline": "La fastback verte qui a fait courir une légende",
    "pullQuote": "On ne l'a jamais entendue venir : le V8 de 6,4 L gronde derrière vous avant que vos yeux croisent ce vert sourd.",
    "story": "San Francisco, 1968. Les collines tombent comme des falaises, le bitume se cabre sous les roues, et une fastback d'un vert si sombre qu'il avale la lumière dévale Taylor Street en apesanteur. Au volant, mâchoire serrée et regard de glace : Steve McQueen, qui conduit lui-même, refusant la doublure. Pendant près de onze minutes, sans musique, rien que le rugissement d'un V8 de 6,4 litres — 390 pouces cubes — et le crissement des pneus, le cinéma invente sa plus belle course-poursuite. Cette Mustang-là ne joue pas un rôle : elle EST le rôle.\n\nSous la tôle, tout est vrai. Le gros bloc « FE » de Ford, sa boîte manuelle à quatre rapports, sa propulsion sèche et nerveuse : une mécanique de série poussée à l'os pour encaisser les sauts d'une ville qui n'a jamais été plate. Deux exemplaires ont servi au tournage ; un seul est la « hero car », celle des gros plans, celle où l'on devine McQueen derrière le pare-brise. Un objet unique, fabriqué non pour la route mais pour la légende.\n\nPuis le silence. Le film devient culte, l'acteur devient mythe, et la voiture, elle, disparaît. Vendue, oubliée, garée quelque part, on finit par la croire perdue à jamais — fantôme vert d'une Amérique révolue.\n\nElle réapparaît en 2018, pour les cinquante ans du film, dans son jus : peinture fatiguée, sièges patinés, chaque éraflure une cicatrice de gloire. La famille qui l'avait gardée la révèle au monde. En 2020, sous le marteau, elle s'envole à 3,74 millions de dollars — la Mustang la plus chère de l'histoire. « On ne possède pas une telle voiture », murmurait un connaisseur ce soir-là. « On en devient, le temps d'un regard, le gardien. »",
    "facts": [
      {
        "year": "1968",
        "label": "Vedette de la course-poursuite de Bullitt"
      },
      {
        "year": "1970s",
        "label": "Vendue, puis perdue de vue"
      },
      {
        "year": "2018",
        "label": "Réapparue pour les 50 ans du film"
      },
      {
        "year": "2020",
        "label": "Vendue 3,74 M$, record mondial Mustang"
      }
    ],
    "image": "/cars/ford-mustang-bullitt-mcqueen.webp",
    "gallery": [
      "/cars/ford-mustang-bullitt-mcqueen-3.webp",
      "/cars/ford-mustang-bullitt-mcqueen-2.webp",
      "/cars/ford-mustang-bullitt-mcqueen-4.webp"
    ],
    "turntable": [
      "/cars/ford-mustang-bullitt-mcqueen-t1.webp",
      "/cars/ford-mustang-bullitt-mcqueen-t2.webp",
      "/cars/ford-mustang-bullitt-mcqueen-t3.webp",
      "/cars/ford-mustang-bullitt-mcqueen-t4.webp",
      "/cars/ford-mustang-bullitt-mcqueen-t6.webp",
      "/cars/ford-mustang-bullitt-mcqueen-t7.webp",
      "/cars/ford-mustang-bullitt-mcqueen-t8.webp"
    ],
    "video360": "/cars/360/ford-mustang-bullitt-mcqueen.mp4",
    "relatedSlugs": [
      "ferrari-275-gtb4-nart-spider",
      "porsche-917k",
      "ferrari-250-gt-california-spider-swb"
    ]
  },
  {
    "slug": "porsche-917k",
    "name": "Porsche 917K",
    "shortName": "Porsche 917K",
    "maker": "Porsche",
    "country": "Allemagne",
    "countryCode": "DE",
    "flag": "🇩🇪",
    "era": "1960s",
    "yearStart": 1969,
    "yearEnd": 1971,
    "years": "1969–1971",
    "built": null,
    "builtLabel": "Série de course · châssis très rares",
    "engine": "Flat-12 4,5 à 5,0 L",
    "power": "580+ ch",
    "topSpeed": "≈ 360 km/h",
    "transmission": "Manuelle 5 rapports",
    "drivetrain": "Moteur central, propulsion",
    "value": "≈ 14 M$+ (2017)",
    "valueUSDM": 14,
    "rarity": 89,
    "rarityLabel": "Châssis de course rarissimes",
    "status": "existe",
    "people": [
      "Steve McQueen"
    ],
    "storyType": "course",
    "tags": [
      "première victoire au Mans",
      "Le Mans (film)",
      "580 ch"
    ],
    "featured": false,
    "accent": "racing",
    "tagline": "La bête à douze cylindres qui dompta enfin le Mans",
    "pullQuote": "Pendant vingt-quatre heures, le flat-12 hurla dans la nuit sarthoise jusqu'à ce que Porsche arrache, enfin, la couronne qui lui avait toujours échappé.",
    "story": "Il est quatre heures du matin sur le circuit de la Sarthe, et la pluie zèbre les phares comme des éclats de verre. Au bout de la ligne droite des Hunaudières, une silhouette basse, presque rampante, déchire l'obscurité à trois cent soixante kilomètres-heure : la 917K, queue tronquée, ventre collé au bitume, son flat-12 hurlant une note que personne, au Mans, n'avait jamais entendue. C'est le cri d'une maison qui, depuis vingt ans, frôlait la gloire sans jamais la saisir.\n\nPorsche avait conçu un monstre. Douze cylindres à plat, quatre virgule cinq puis cinq litres de cylindrée, plus de cinq cent quatre-vingts chevaux logés dans une carrosserie d'à peine huit cents kilos. La première 917 « longue » s'était révélée diabolique, instable, presque suicidaire à pleine vitesse. C'est en raccourcissant et en relevant sa queue — le fameux « K » pour Kurzheck — qu'on apprivoisa la bête, transformant un cauchemar aérodynamique en arme de précision. Chaque châssis fut fabriqué à la main, en si petit nombre que les voir réunis tient aujourd'hui du miracle.\n\nEn juin 1970, Hans Herrmann et Richard Attwood franchirent la ligne d'arrivée sous une pluie battante. Première victoire absolue de Porsche aux 24 Heures du Mans. La maison de Stuttgart venait d'entrer dans la légende par la grande porte, au volant d'une voiture bleu et blanc Gulf que le monde entier allait bientôt connaître.\n\nCar Steve McQueen, fiévreux d'asphalte et d'authenticité, immortalisa la 917K dans son film « Le Mans ». Sur l'écran, elle cessa d'être une machine pour devenir un fantasme. Cinquante ans plus tard, l'un de ces châssis s'échangeait contre plus de quatorze millions de dollars : le prix d'une chair de poule devenue éternelle.",
    "facts": [
      {
        "year": "1969",
        "label": "Naissance de la 917 de course"
      },
      {
        "year": "1969",
        "label": "La version « K » apprivoise la bête"
      },
      {
        "year": "1970",
        "label": "Première victoire absolue au Mans"
      },
      {
        "year": "1971",
        "label": "Immortalisée par le film de McQueen"
      },
      {
        "year": "2017",
        "label": "Record à plus de 14 M$"
      }
    ],
    "image": "/cars/porsche-917k.webp",
    "gallery": [
      "/cars/porsche-917k-3.webp",
      "/cars/porsche-917k-2.webp",
      "/cars/porsche-917k-4.webp"
    ],
    "turntable": [],
    "relatedSlugs": [
      "ferrari-275-gtb4-nart-spider",
      "ford-mustang-bullitt-mcqueen",
      "aston-martin-db4-gt-zagato"
    ]
  }
];

export function getCar(slug: string): Car | undefined {
  return cars.find((c) => c.slug === slug);
}

export const makers: string[] = Array.from(new Set(cars.map((c) => c.maker))).sort((a, b) =>
  a.localeCompare(b, "fr"),
);

export const countries: string[] = Array.from(new Set(cars.map((c) => c.country))).sort((a, b) =>
  a.localeCompare(b, "fr"),
);
