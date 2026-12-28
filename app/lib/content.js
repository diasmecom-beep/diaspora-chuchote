// Contenu éditorial sur les diasporas africaines et afrodescendantes (Afrique, Caraïbes,
// Amériques, Europe) et le continent. Chaque synthèse cite ses sources (champ `sources`) :
// elle est rédigée par la rédaction et ne reproduit pas les articles d'origine.
// À terme, ce contenu viendra d'un CMS.

const P = (s) => s.trim();

export const ARTICLES = [
  // ─────────────────────  MATIN 28/12  ─────────────────────
  {
    slug: "rdc-est-combats-frn-uvira-decembre-2026",
    title: "RDC : l'ex-M23 progresse vers Uvira, la trêve de plus en plus fictive",
    standfirst:
      "Malgré les accords de Washington et de Doha, les combats se sont intensifiés en décembre entre l'armée congolaise et la coalition FRN, héritière du M23, dans le Sud et le Nord-Kivu. Human Rights Watch alerte sur la protection des civils.",
    volet: "politique",
    kind: "info",
    author: "La rédaction",
    role: "Politique",
    date: "2026-12-28",
    reading: 4,
    tags: ["RDC", "Conflit", "Grands Lacs"],
    sources: [
      { name: "La Libre / Belga - « Violences dans l'est de la RDC : combats intenses entre l'armée congolaise et l'ex-M23 »", url: "https://www.lalibre.be/dernieres-depeches/2026/12/22/violences-dans-lest-de-la-rdc-combats-intenses-entre-larmee-congolaise-et-lex-m23-U4WWUHHTUJBQLLOBQZWGWVCMPI" },
      { name: "Human Rights Watch - « En RD Congo, la reprise des combats ravive les inquiétudes concernant la protection »", url: "https://www.hrw.org/fr/news/2026/12/11/en-rd-congo-la-reprise-des-combats-ravive-les-inquietudes-concernant-la-protection" },
      { name: "allAfrica - « Congo-Kinshasa : Violents combats entre les Wazalendo et les rebelles du FRN à Masisi »", url: "https://fr.allafrica.com/stories/202612130034.html" },
      { name: "allAfrica - « Congo-Kinshasa : Combats au Kivu - Le FRN occupe Luvungi, les FARDC et les Wazalendo reprennent Bunyakiri et Kalonge »", url: "https://fr.allafrica.com/stories/202611300451.html" },
    ],
    body: [
      P(`Depuis la fin novembre, les combats se sont intensifiés dans l'est de la République démocratique du Congo. Le 30 novembre, la coalition armée aujourd'hui désignée FRN - héritière du M23, longtemps soutenu par le Rwanda selon l'ONU et plusieurs gouvernements occidentaux, ce que Kigali conteste - s'est emparée de Luvungi, à une quarantaine de kilomètres d'Uvira (Sud-Kivu), tandis que l'armée congolaise (FARDC) et les milices Wazalendo reprenaient Bunyakiri et Kalonge.`),
      P(`La tension est restée vive tout le mois de décembre : les 11 et 12, de nouveaux affrontements ont opposé Wazalendo et FRN autour de Masisi, dans le Nord-Kivu. Le 22 décembre, l'armée congolaise faisait état de combats intenses depuis plusieurs jours en direction d'Uvira, cité stratégique du Sud-Kivu que la coalition rebelle cherche à atteindre.`),
      P(`Pour Human Rights Watch, cette reprise des combats ravive les inquiétudes sur la protection des civils : des familles fuient vers le Burundi voisin, dans une région déjà marquée par des déplacements massifs depuis fin 2025.`),
      P(`Ces affrontements interviennent alors que plusieurs processus sont censés encadrer la crise : l'accord de Washington signé en décembre 2025 entre Kinshasa et Kigali, la feuille de route négociée à Doha avec le FRN en 2026, et un accord d'avril 2026 sur l'accès humanitaire. Un baromètre de suivi indépendant estimait fin 2026 qu'à peine un peu plus d'un cinquième des engagements pris à Washington avaient été tenus - un écart entre les textes signés et la réalité du terrain qui nourrit la frustration d'une diaspora congolaise mobilisée de longue date en Europe et en Amérique du Nord sur le sort de l'est du pays.`),
    ],
  },
  {
    slug: "senegal-budget-2027-decret-faye-fmi",
    title: "Sénégal : le budget 2027 entre en vigueur par décret, après son rejet à l'Assemblée",
    standfirst:
      "Le président Bassirou Diomaye Faye a eu recours au décret pour faire appliquer la loi de finances 2027, après son rejet par les députés. Dakar doit boucler ce budget avant l'examen par le FMI d'un prêt de 2,2 milliards de dollars.",
    volet: "politique",
    kind: "info",
    author: "La rédaction",
    role: "Politique",
    date: "2026-12-28",
    reading: 4,
    tags: ["Sénégal", "Budget", "FMI"],
    sources: [
      { name: "Al Jazeera - « Senegal's Faye bypasses parliament to enact 2027 budget for IMF bailout »", url: "https://www.aljazeera.com/news/2026/12/15/senegals-faye-bypasses-parliament-to-enact-2027-budget-for-imf-bailout" },
      { name: "Le Soleil - « Budget 2027 : le président Diomaye Faye met la loi de finances en vigueur par décret après son rejet à l'Assemblée »", url: "https://lesoleil.sn/actualites/economie/budget-2027-le-president-diomaye-faye-met-la-loi-de-finances-en-vigueur-par-decret-apres-son-rejet-a-lassemblee/" },
      { name: "Ndarinfo - « Assemblée nationale : la résolution de Pastef sur le décret du budget 2027 examinée le 30 décembre »", url: "https://www.ndarinfo.com/Assemblee-nationale-la-resolution-de-Pastef-sur-le-decret-du-budget-2027-examinee-le-30-decembre_a47572.html" },
    ],
    body: [
      P(`Le 18 novembre 2026, l'Assemblée nationale sénégalaise a rejeté la première partie du projet de loi de finances 2027 - consacrée aux recettes, au plafond des dépenses et à la dette publique - par 126 voix contre, 18 pour et 3 abstentions.`),
      P(`La Constitution sénégalaise impose un délai de 60 jours pour l'adoption d'une loi de finances ; ce délai a expiré le 11 décembre sans qu'un nouveau texte ne soit voté. Le président Bassirou Diomaye Faye a alors mis la loi de finances 2027 en vigueur par décret, le 14 décembre, via le décret n° 2026-2809 - un recours déjà utilisé début novembre pour la loi de finances rectificative 2026.`),
      P(`Selon plusieurs médias, dont Al Jazeera, le calendrier n'est pas neutre : le conseil d'administration du FMI ne doit examiner le programme de 2,2 milliards de dollars négocié avec Dakar qu'une fois le budget 2027 formellement en vigueur.`),
      P(`Fait notable, la contestation ne vient pas seulement de l'opposition : le Bureau de l'Assemblée nationale, présidé par Ousmane Sonko - par ailleurs chef du parti au pouvoir Pastef -, a déclaré recevable le 16 décembre une résolution déposée par le groupe parlementaire Pastef lui-même contre ce décret. Son examen, prévu le 30 décembre, dira si la majorité présidentielle reste unie sur la méthode budgétaire du chef de l'État.`),
    ],
  },
  {
    slug: "quebec-plan-immigration-2027-reduction",
    title: "Québec confirme une nouvelle baisse de ses seuils d'immigration pour 2027",
    standfirst:
      "Après un resserrement en 2026, le gouvernement québécois annonce vouloir réduire encore les volumes d'immigration permanente et temporaire. Une orientation qui touche directement les candidats francophones venus d'Afrique.",
    volet: "societe",
    kind: "info",
    author: "La rédaction",
    role: "Société",
    date: "2026-12-28",
    reading: 4,
    tags: ["Québec", "Immigration francophone", "Canada"],
    sources: [
      { name: "Gouvernement du Québec - « Dépôt du Plan d'immigration du Québec 2027 : réduire les volumes pour alléger la pression sur les services publics »", url: "https://www.quebec.ca/nouvelles/actualites/details/depot-du-plan-dimmigration-du-quebec-2027-reduire-les-volumes-pour-alleger-la-pression-sur-les-services-publics-73464" },
      { name: "Gouvernement du Québec - « Planification pluriannuelle de l'immigration 2026-2029 : Québec baisse ses seuils d'immigration »", url: "https://www.quebec.ca/nouvelles/actualites/details/planification-pluriannuelle-et-plan-dimmigration-2026-quebec-baisse-ses-seuils-dimmigration-66857" },
      { name: "Actualités UL (Université Laval) - « Quatre chiffres sur la planification de l'immigration au Québec et au Canada »", url: "https://nouvelles.ulaval.ca/2025/11/10/quatre-chiffres-sur-la-planification-de-limmigration-au-quebec-et-au-canada-79fbe858-5560-4171-a6ce-b99ad45a2ff9" },
    ],
    body: [
      P(`Le gouvernement du Québec a annoncé, le 10 décembre 2026, le dépôt de son Plan d'immigration 2027. Porté par la ministre de l'Immigration, de la Francisation et de l'Intégration Catherine Gentilcore, le texte confirme la volonté de réduire les volumes d'immigration permanente et temporaire pour alléger la pression sur les services publics, dans la continuité des orientations pluriannuelles 2026-2029 déjà annoncées.`),
      P(`Pour 2026, ces orientations prévoyaient l'admission de 45 000 résidents permanents, dont une tranche d'environ 28 800 admissions économiques par an (fourchette de 27 500 à 30 100). Québec affichait aussi l'objectif de porter à 100 % la part de l'immigration économique francophone.`),
      P(`Ce resserrement intervient alors que le fédéral vise, de son côté, une cible de 9 % d'admissions de résidents permanents francophones hors Québec en 2026, en hausse progressive vers 12 % d'ici 2029 - deux politiques qui, mises bout à bout, redessinent les portes d'entrée disponibles pour les candidats francophones originaires d'Afrique subsaharienne et du Maghreb.`),
      P(`Une autre annonce du même mois illustre la même logique : Québec veut aussi réorienter le traitement du Programme de l'expérience québécoise vers les dossiers qui répondent aux besoins de main-d'œuvre des régions, plutôt que vers Montréal. Pour la diaspora africaine francophone, déjà présente dans les filières santé, construction et technologies de l'information, ces ajustements successifs rendent la trajectoire vers la résidence permanente plus incertaine qu'il y a deux ans.`),
    ],
  },
  {
    slug: "zlecaf-ocde-accord-investissement-paris-2026",
    title: "La ZLECAf et l'OCDE signent un accord pour attirer davantage d'investissements",
    standfirst:
      "Un protocole d'accord signé à Paris le 10 décembre engage le secrétariat de la zone de libre-échange continentale africaine et l'OCDE sur l'investissement, la concurrence et le commerce numérique.",
    volet: "economie",
    kind: "info",
    author: "La rédaction",
    role: "Économie",
    date: "2026-12-28",
    reading: 3,
    tags: ["ZLECAf", "OCDE", "Investissement"],
    sources: [
      { name: "OCDE - « OECD and African Continental Free Trade Area Secretariat sign memorandum of understanding to strengthen co-operation »", url: "https://www.oecd.org/en/about/news/announcements/2026/12/oecd-and-african-continental-free-trade-area-secretariat-sign-memorandum-of-understanding-to-strengthen-co-operation.html" },
      { name: "ACP (Agence congolaise de presse) - « Zlecaf : signature d'un protocole d'accord pour attirer plus d'investissements »", url: "https://acp.cd/business/zlecaf-signature-dun-protocole-daccord-pour-attirer-plus-dinvestissements/" },
    ],
    body: [
      P(`Le secrétariat de la Zone de libre-échange continentale africaine (ZLECAf) et l'Organisation de coopération et de développement économiques (OCDE) ont signé, le 10 décembre 2026 à Paris, un protocole d'accord destiné à renforcer leur coopération, en marge d'une rencontre de l'OCDE consacrée à l'investissement.`),
      P(`Le texte a été signé par le secrétaire général de l'OCDE, Mathias Cormann, et le secrétaire général de la ZLECAf, Wamkele Mene. Il couvre plusieurs domaines prioritaires : le protocole ZLECAf sur l'investissement, la politique de concurrence, le commerce numérique, ainsi que la recherche et les statistiques.`),
      P(`L'objectif affiché est de renforcer la prévisibilité réglementaire sur le continent, afin d'attirer des investissements aussi bien africains qu'étrangers. Le protocole sur l'investissement de la ZLECAf avait été adopté par les chefs d'État africains en février 2023 ; depuis le début de l'année 2026, plusieurs États membres ont engagé des audits réglementaires pour aligner leurs cadres nationaux d'investissement sur ce texte.`),
      P(`Pour les investisseurs issus de la diaspora, souvent freinés par l'hétérogénéité des règles d'un pays à l'autre, ce partenariat technique ne change rien dans l'immédiat - mais il s'inscrit dans l'ambition affichée par la ZLECAf depuis son lancement : un marché unique capable de canaliser l'épargne et l'investissement africains et diasporiques vers la production locale plutôt que vers l'importation.`),
    ],
  },
  // ─────────────────────  ACTUALITÉ AFRODESCENDANTE  ─────────────────────
  {
    slug: "nahel-cassation-requalification-2026",
    title: "Mort de Nahel : la Cour de cassation annule la requalification, le procès en suspens",
    standfirst:
      "Trois ans après la mort de l'adolescent tué à Nanterre lors d'un contrôle routier, la procédure connaît un nouveau rebondissement. Le débat sur les violences policières et leur traitement judiciaire reste vif.",
    volet: "societe",
    kind: "info",
    author: "La rédaction",
    role: "Société",
    date: "2026-08-26",
    reading: 5,
    featured: "top",
    tags: ["Violences policières", "Justice", "France"],
    sources: [
      { name: "Wikipédia - « Mort de Nahel Merzouk » (chronologie judiciaire)", url: "https://fr.wikipedia.org/wiki/Mort_de_Nahel_Merzouk" },
      { name: "franceinfo - « La Défenseure des droits demande une procédure disciplinaire contre les policiers »", url: "https://www.franceinfo.fr/faits-divers/adolescent-tue-par-un-policier-a-nanterre/mort-de-nahel-la-defenseure-des-droits-demande-une-procedure-disciplinaire-contre-les-policiers_8068850.html" },
      { name: "The Conversation - « Mort de Nahel : cas emblématique d'une justice qui minore les violences policières ? »", url: "https://theconversation.com/mort-de-nahel-cas-emblematique-dune-justice-qui-minore-les-violences-policieres-278559" },
    ],
    body: [
      P(`Le 5 mars 2026, la cour d'appel de Versailles avait ordonné le renvoi du policier pour « violences ayant entraîné la mort sans intention de la donner », écartant l'intention homicide. Le 12 juin 2026, la Cour de cassation a annulé cette requalification, jugeant la décision « non justifiée » - ce qui renvoie l'affaire devant une nouvelle juridiction et repousse encore la tenue d'un procès.`),
      P(`La mort de l'adolescent, tué le 27 juin 2023 lors d'un contrôle routier à Nanterre, avait déclenché plusieurs nuits d'émeutes. La Défenseure des droits, Claire Hédon, a demandé au ministère de l'Intérieur d'engager une procédure disciplinaire contre les policiers impliqués.`),
      P(`Au-delà du dossier, la séquence relance un débat récurrent : selon plusieurs travaux, la majorité des personnes tuées lors de refus d'obtempérer depuis 2017 étaient noires ou perçues comme arabes. Chercheurs et associations dénoncent une justice qui, selon eux, « minore » ces affaires ; les syndicats de police contestent cette lecture.`),
      P(`Pour les familles concernées et les collectifs de quartier, l'enjeu dépasse la peine encourue : c'est la question de savoir si un contrôle qui tourne mal peut, un jour, être jugé comme tel.`),
    ],
  },
  {
    slug: "miss-univers-2025-polemiques-olivia-yace",
    title: "Miss Univers 2025 : un concours miné par les polémiques, la 4e place d'Olivia Yacé qui claque la porte",
    standfirst:
      "Accusations de sélection truquée, démissions de jurés, propos humiliants d'un dirigeant : l'édition 2025 restera l'une des plus contestées. L'Ivoirienne Olivia Yacé, 4e, a renoncé à son titre continental.",
    volet: "culture",
    kind: "info",
    author: "La rédaction",
    role: "Culture",
    date: "2026-08-24",
    reading: 4,
    featured: "top",
    tags: ["Miss Univers", "Côte d'Ivoire", "Polémique"],
    sources: [
      { name: "allAfrica - « Miss Univers 2025 : Olivia Yacé illumine la scène mondiale et décroche une brillante 4e place »", url: "https://fr.allafrica.com/stories/202511210513.html" },
      { name: "FashionUnited - « Miss Mexique sacrée Miss Univers 2025 sur fond de polémique »", url: "https://fashionunited.fr/actualite/people/miss-mexique-sacree-miss-univers-2025-sur-fond-de-polemique-et-dune-vague-de-soutien-feministe/2025112140022" },
      { name: "E! News - « Why Miss Universe 2025 Contestant Olivia Yacé Renounced Her Title »", url: "https://www.eonline.com/news/1425463/olivia-yace-renounces-miss-universe-title" },
      { name: "Wikipedia - « Olivia Yacé »", url: "https://en.wikipedia.org/wiki/Olivia_Yac%C3%A9" },
    ],
    body: [
      P(`Le sacre de la Mexicaine Fátima Bosch a été éclipsé par une cascade de controverses : un « jury alternatif » aurait présélectionné les 30 finalistes avant même les épreuves préliminaires ; deux jurés, dont l'ancien footballeur Claude Makélélé, ont démissionné en dénonçant un manque de transparence ; un dirigeant du concours a publiquement traité de « bête » la future gagnante lors d'une réunion.`),
      P(`Dans ce contexte, la performance de l'Ivoirienne Olivia Yacé, classée 4e, a été saluée comme un temps fort pour l'Afrique. Quelques jours plus tard, la candidate de 27 ans a renoncé au titre de « Miss Univers Afrique et Océanie » qui lui avait été attribué, ainsi qu'à toute affiliation future au comité, invoquant la fidélité à ses valeurs : « respect, dignité, excellence et égalité des chances ».`),
      P(`Ancienne 2e dauphine de Miss Monde 2021 et Miss Monde Afrique, Olivia Yacé devient, malgré elle, un symbole : celui d'une représentation africaine qui s'impose sur la scène mondiale tout en refusant d'en cautionner les dérives.`),
    ],
  },
  {
    slug: "ouragan-melissa-caraibes-reconstruction",
    title: "Ouragan Melissa : deux mois après, les Caraïbes toujours dans l'urgence",
    standfirst:
      "La tempête de catégorie 5 qui a frappé la Jamaïque, Haïti et Cuba fin octobre 2025 a touché près de six millions de personnes. La reconstruction patine, faute de financement.",
    volet: "societe",
    kind: "info",
    author: "La rédaction",
    role: "Société",
    date: "2026-08-22",
    reading: 4,
    tags: ["Caraïbes", "Catastrophe climatique", "Haïti"],
    sources: [
      { name: "ONU Info - « Ouragan Melissa : l'ONU alerte sur l'ampleur de la dévastation en Haïti et en Jamaïque »", url: "https://news.un.org/fr/story/2025/11/1157806" },
      { name: "la1ère / franceinfo - « Près de deux mois après l'ouragan Melissa, la faim et les abris de fortune persistent »", url: "https://la1ere.franceinfo.fr/guadeloupe/pres-de-deux-mois-apres-l-ouragan-melissa-la-faim-et-les-abris-de-fortune-persistent-dans-les-caraibes-1653740.html" },
      { name: "UNICEF - « L'ouragan Melissa menace 1,6 million d'enfants dans les Caraïbes »", url: "https://www.unicef.fr/article/louragan-melissa-menace-16-million-denfants-dans-les-caraibes/" },
    ],
    body: [
      P(`Le 28 octobre 2025, l'ouragan Melissa a touché le sud de la Jamaïque avec des vents dépassant 250 km/h, avant de balayer Haïti et Cuba. C'est l'un des ouragans atlantiques les plus puissants jamais enregistrés. Selon l'ONU, près de six millions de personnes ont été affectées et les dégâts dépassent huit milliards de dollars.`),
      P(`Deux mois plus tard, la situation reste critique : des milliers de familles vivent sous des abris de fortune, l'accès à l'eau potable et aux soins est fragile, et les pertes agricoles compromettent la prochaine saison. Le plan de réponse humanitaire pour Haïti, chiffré à 908 millions de dollars, n'était financé qu'à 21 %.`),
      P(`Les diasporas caribéennes d'Amérique du Nord et d'Europe se sont mobilisées - collectes, envois de matériel, pression sur les gouvernements. Comme après chaque catastrophe, elles jouent un rôle d'amortisseur que peu de bilans officiels comptabilisent.`),
    ],
  },
  {
    slug: "deuxieme-decennie-ascendance-africaine-reparations",
    title: "Personnes d'ascendance africaine : la deuxième Décennie de l'ONU met les réparations au centre",
    standfirst:
      "Ouverte en 2025 pour dix ans, la nouvelle Décennie internationale a pour thème « considération, justice et développement ». L'Union africaine a fait de 2025 son « année des réparations ».",
    volet: "politique",
    kind: "info",
    author: "La rédaction",
    role: "Politique",
    date: "2026-08-20",
    reading: 5,
    tags: ["ONU", "Réparations", "Afrodescendants"],
    sources: [
      { name: "ONU - « L'Assemblée générale proclame la deuxième Décennie internationale des personnes d'ascendance africaine »", url: "https://press.un.org/fr/2024/ag12669.doc.htm" },
      { name: "HCDH - « L'Instance permanente pour les personnes d'ascendance africaine met en lumière la justice réparatrice et la dignité »", url: "https://www.ohchr.org/fr/stories/2026/04/un-permanent-forum-people-african-descent-spotlights-reparatory-justice-and-dignity" },
      { name: "Nations Unies - Forum permanent pour les personnes d'ascendance africaine", url: "https://www.un.org/fr/observances/decade-people-african-descent/permanent-forum" },
    ],
    body: [
      P(`En décembre 2024, l'Assemblée générale des Nations unies a proclamé une deuxième Décennie internationale des personnes d'ascendance africaine, du 1er janvier 2025 au 31 décembre 2034, sur le thème « Personnes d'ascendance africaine : considération, justice et développement ». Elle prolonge une première décennie (2015-2024) jugée insuffisamment suivie d'effets.`),
      P(`La question des réparations pour l'esclavage et la colonisation en est devenue le fil conducteur. L'Union africaine a désigné 2025 « année de la justice pour les Africains et les personnes d'ascendance africaine grâce aux réparations », et l'Instance permanente onusienne, réunie en 2026, a placé la « justice réparatrice » au cœur de ses recommandations.`),
      P(`Le sujet reste politiquement explosif : plusieurs anciennes puissances coloniales refusent le principe même d'une réparation financière, quand d'autres acteurs plaident pour des formes non monétaires - mémoire, restitution, coopération, accès aux données. Pour les diasporas afrodescendantes, l'enjeu immédiat est aussi statistique : être comptées pour être prises en compte.`),
    ],
  },
  {
    slug: "afrodescendants-amerique-latine-invisibilite-statistique",
    title: "Amérique latine : 130 millions d'afrodescendants, longtemps absents des statistiques",
    standfirst:
      "Le Brésil compte à lui seul quelque 105 millions de personnes se déclarant noires ou métisses. Ailleurs, l'absence de données raciales freine encore les politiques de lutte contre les inégalités.",
    volet: "societe",
    kind: "info",
    author: "La rédaction",
    role: "Société",
    date: "2026-08-18",
    reading: 4,
    tags: ["Amérique latine", "Brésil", "Données"],
    sources: [
      { name: "Nations Unies - « Race et pauvreté en Amérique latine : les besoins des descendants d'Africains »", url: "https://www.un.org/fr/chronicle/article/race-et-pauvrete-en-amerique-latine-les-besoins-des-descendants-dafricains-en-matiere-de" },
      { name: "Éditions de l'IHEAL - « Dictionnaire politique de l'Amérique latine : Afrodescendance »", url: "https://books.openedition.org/iheal/14092?lang=en" },
      { name: "Fondation Jean-Jaurès - « Les Afro-Américaines d'Amérique latine »", url: "https://www.jean-jaures.org/videos-podcasts/les-afro-americaines-damerique-latine/" },
    ],
    body: [
      P(`L'Amérique latine comptait environ 133 millions d'afrodescendants au milieu des années 2010, soit près d'un quart de sa population, dont plus de 90 % au Brésil et au Venezuela. Le Brésil, qui publie régulièrement des statistiques raciales, recense autour de 105 millions de personnes noires ou métisses.`),
      P(`Ailleurs, la situation est contrastée. Une douzaine de pays ont introduit ces dernières années une question sur la couleur, la « race » ou l'auto-identification afrodescendante dans leurs recensements ; mais beaucoup ne disposent toujours d'aucun décompte fiable, ce qui rend difficile toute politique ciblée en matière d'éducation, de santé ou d'emploi.`),
      P(`Historiquement marginalisées dans l'accès aux services publics comme aux responsabilités politiques, ces populations gagnent en visibilité - quotas universitaires au Brésil, circonscriptions réservées en Colombie - mais partent de loin. La deuxième Décennie de l'ONU pourrait accélérer la collecte de données, préalable à toute mesure.`),
    ],
  },
  {
    slug: "africa-next-awards-2026-excellence-diaspora",
    title: "Africa Next Awards : une nouvelle cérémonie pour célébrer l'excellence africaine et sa diaspora",
    standfirst:
      "La première édition se tient le 3 septembre 2026 aux Folies Bergère, à Paris. Cent personnalités de 35 pays y seront distinguées - entrepreneurs, chercheurs, artistes, dirigeants.",
    volet: "culture",
    kind: "info",
    author: "La rédaction",
    role: "Culture",
    date: "2026-08-16",
    reading: 3,
    tags: ["Diaspora", "Distinctions", "Paris"],
    sources: [
      { name: "allAfrica - « Africa Next Awards veut célébrer l'excellence africaine à Paris »", url: "https://fr.allafrica.com/stories/202608050702.html" },
      { name: "Fraternité Matin - « Distinction des leaders africains et de la diaspora : Africa Next Awards »", url: "https://www.fratmat.info/article/2643720/culture/distinction-des-leaders-africains-et-de-la-diaspora-africa-next-awards-veut-celebrer-lexcellence-africaine-a-paris" },
    ],
    body: [
      P(`Le 3 septembre 2026, le théâtre des Folies Bergère accueille la première édition des Africa Next Awards, une cérémonie qui entend distinguer chaque année les femmes et les hommes contribuant au rayonnement du continent et de sa diaspora.`),
      P(`Pour ce lancement, cent personnalités issues de 35 pays africains doivent être honorées : entrepreneurs, innovateurs, artistes, dirigeants, chercheurs, investisseurs et acteurs de la société civile.`),
      P(`L'initiative rejoint une série de rendez-vous - Baobab Awards, Prix Fonds Afro-Entrepreneurs, Prix d'Excellence de l'Étudiant Africain - qui, depuis Paris, Angers ou Montréal, cherchent à rendre visibles des parcours de réussite trop peu médiatisés.`),
    ],
  },

  // ─────────────────────────────  ÉCONOMIE  ─────────────────────────────
  {
    slug: "commerce-intra-africain-230-milliards-2026",
    title: "Le commerce entre pays africains devrait atteindre 230 milliards de dollars en 2026",
    standfirst:
      "Porté par le système de paiement panafricain PAPSS et la baisse des barrières douanières, l'échange intra-continental progresse de 10 % sur un an, selon Afreximbank.",
    volet: "economie",
    kind: "info",
    author: "La rédaction",
    role: "Économie",
    date: "2026-08-25",
    reading: 4,
    featured: "lead",
    tags: ["ZLECAf", "Commerce", "PAPSS"],
    sources: [
      { name: "Agence Ecofin - « Le commerce intra-africain devrait croître de 10 % en 2026, à 230 milliards $ »", url: "https://www.agenceecofin.com/actualites/1104-137455-le-commerce-intra-africain-devrait-croitre-de-10-en-2026-a-230-milliards-afreximbank" },
      { name: "Managers.tn - Biashara Afrika 2026, déclaration du secrétaire général de la ZLECAf", url: "https://managers.tn/2026/05/18/biashara-afrika-2026-le-secretaire-general-de-la-zlecaf-annonce-une-hausse-du-commerce-intra-africain-a-230-milliards-de-dollars-dici-2027/" },
      { name: "Africa24 TV - « La ZLECAf enregistre 230 milliards USD d'échanges intra-africains en 2026 »", url: "https://africa24tv.com/afrique-la-zlecaf-enregistre-230-milliards-usd-dechanges-intra-africains-en-2026/" },
    ],
    body: [
      P(`Le commerce entre pays africains devrait s'établir à 230 milliards de dollars en 2026, contre 210 milliards un an plus tôt, d'après les projections d'Afreximbank relayées par l'Agence Ecofin. Sa part dans les échanges totaux du continent passerait de 15 % à 16 %.`),
      P(`Trois leviers expliquent cette accélération. D'abord l'entrée en service du Système panafricain de paiement et de règlement (PAPSS), censé réduire de 20 à 30 % les coûts de change en permettant aux entreprises de régler leurs factures en monnaies locales. Ensuite la suppression progressive de barrières non tarifaires sur les principaux corridors. Enfin l'adoption du protocole de la Zone de libre-échange continentale africaine (ZLECAf) sur le commerce numérique.`),
      P(`La mise en œuvre tarifaire avance, avec l'objectif d'éliminer 90 % des droits de douane sur les échanges internes. La ZLECAf regroupe 54 pays et 1,3 milliard de consommateurs, ce qui en fait la plus vaste zone de libre-échange du monde par le nombre d'États.`),
      P(`Pour les entrepreneurs de la diaspora, l'enjeu est concret : une marque montée à Paris ou à Montréal peut viser un marché continental plutôt qu'un seul pays, à condition que la logistique suive - ce qui reste, de l'aveu des industriels, le maillon faible.`),
    ],
  },
  {
    slug: "croissance-afrique-2026-42-pourcent-resilience",
    title: "Croissance africaine 2026 : 4,2 %, une résilience qui tient face aux turbulences",
    standfirst:
      "La Banque africaine de développement table sur une croissance de 4,2 % cette année, en léger repli, avant un rebond à 4,4 % en 2027. La transformation locale prend le pas sur l'extraction.",
    volet: "economie",
    kind: "info",
    author: "La rédaction",
    role: "Économie",
    date: "2026-08-24",
    reading: 5,
    featured: "top",
    tags: ["Croissance", "BAD", "AFD"],
    sources: [
      { name: "Banque africaine de développement - « Perspectives économiques en Afrique 2026 »", url: "https://www.afdb.org/fr/news-and-events/press-releases/la-croissance-africaine-resiste-face-aux-turbulences-mondiales-selon-le-rapport-perspectives-economiques-en-afrique-2026-93627" },
      { name: "Agence française de développement - « L'Économie africaine 2026 »", url: "https://www.afd.fr/fr/commmuniques-de-presse/publication-de-leconomie-africaine-2026-par-lagence-francaise-de" },
      { name: "Regard d'Afrique (Paul Derreumaux) - « Croissance économique 2026 : l'Afrique en tête ? »", url: "https://www.paul-derreumaux.com/croissance-economique-2026-lafrique-en-tete/" },
    ],
    body: [
      P(`La croissance du continent africain devrait atteindre 4,2 % en 2026, contre 4,4 % en 2025, avant de remonter à 4,4 % en 2027, selon le rapport « Perspectives économiques en Afrique 2026 » de la Banque africaine de développement (BAD). L'institution souligne une résilience « persistante » face aux tensions géopolitiques, au resserrement financier mondial et aux perturbations des chaînes d'approvisionnement.`),
      P(`De son côté, l'Agence française de développement a publié son ouvrage annuel « L'Économie africaine 2026 », dans un contexte marqué par la contrainte budgétaire de nombreux États, l'urgence climatique et une démographie qui reste le principal atout : 1,4 milliard d'habitants, un âge médian de 19 ans, et d'ici 2035 un quart de la population active mondiale.`),
      P(`Le message commun de ces travaux : la croissance ne repose plus seulement sur les matières premières, mais de plus en plus sur la transformation locale et l'innovation. Les analystes pointent aussi un paradoxe de financement : les investisseurs institutionnels gèrent quelque 4 000 milliards de dollars d'actifs, mais y consacrent moins de 2,7 % aux infrastructures et aux secteurs productifs africains.`),
    ],
  },
  {
    slug: "burkina-faso-diaspora-bond-224-millions",
    title: "Burkina Faso : le « Diaspora Bond » vise 224 millions de dollars pour les infrastructures",
    standfirst:
      "L'emprunt obligataire patriotique a été ouvert à la souscription du 6 mai au 6 juin 2026, à partir de 10 000 FCFA, avec des rendements de 6,75 % à 6,85 %.",
    volet: "economie",
    kind: "info",
    author: "La rédaction",
    role: "Économie",
    date: "2026-08-22",
    reading: 4,
    featured: "top",
    tags: ["Diaspora bond", "Épargne", "Burkina Faso"],
    sources: [
      { name: "Agence Ecofin - « Diaspora bonds : le Burkina Faso lance une levée de 224 millions $ »", url: "https://www.agenceecofin.com/actualites-finance/0705-138219-diaspora-bonds-le-burkina-faso-lance-une-levee-de-224-millions-pour-les-infrastructures" },
      { name: "Quotidien Sidwaya - lancement officiel de la souscription", url: "https://www.sidwaya.info/renforcement-des-investissements-de-la-diaspora-le-burkina-faso-lance-officiellement-la-souscription-a-lemprunt-obligataire-patriotique-diaspora-bond/" },
      { name: "leFaso.net - « L'emprunt obligataire Diaspora Bonds ouvert du 6 mai au 6 juin 2026 »", url: "https://lefaso.net/spip.php?article146289=" },
      { name: "Connectionivoirienne - « La Côte d'Ivoire peut compter sur les émissions de Diaspora Bonds »", url: "https://connectionivoirienne.net/2026/05/31/pour-financer-son-developpement-la-cote-divoire-peut-compter-sur-les-emissions-de-diaspora-bonds/" },
    ],
    body: [
      P(`Le Burkina Faso a ouvert le 6 mai 2026 la première phase de son programme de « Diaspora Bonds », avec l'objectif de mobiliser 125 milliards de FCFA (environ 224 millions de dollars). Le programme global porte sur 240 milliards de FCFA étalés sur 2026-2027.`),
      P(`Deux tranches ont été proposées : une émission à cinq ans rémunérée à 6,75 % pour 45 milliards de FCFA, et une émission à sept ans à 6,85 % pour 80 milliards. La souscription, ouverte jusqu'au 6 juin, était accessible dès 10 000 FCFA - un seuil pensé pour toucher largement les Burkinabè de l'étranger.`),
      P(`Les fonds doivent financer l'énergie, l'agro-industrie, le logement et la transformation économique du pays. Le principe : l'État mobilise l'épargne de la diaspora en échange d'une garantie de remboursement et d'un rendement.`),
      P(`D'autres pays de la région suivent la même voie. Le Sénégal avait émis un « Diaspora Bond » via la BHS dès 2019 (20 milliards de FCFA, 6,25 %, avantages fiscaux au-delà de cinq ans), et la Côte d'Ivoire étudie le mécanisme. Le Mali a par ailleurs accueilli du 16 au 18 juillet 2026 la deuxième édition de son Forum international des diasporas.`),
    ],
  },
  {
    slug: "transferts-argent-frais-8-pourcent-2026",
    title: "Transferts d'argent : 8,5 % de frais en moyenne, plus de 8 milliards de dollars par an",
    standfirst:
      "Envoyer 200 euros vers l'Afrique subsaharienne coûtait en moyenne 8,46 % au troisième trimestre 2025, selon la Banque mondiale. Les services spécialisés diaspora cassent les prix sur certains corridors.",
    volet: "economie",
    kind: "info",
    author: "La rédaction",
    role: "Économie",
    date: "2026-08-20",
    reading: 5,
    featured: "brief",
    tags: ["Transferts", "Banque mondiale", "Fintech"],
    sources: [
      { name: "Djangui - « Transfert d'argent diaspora : crypto, mobile money ou tontine ? Guide comparatif 2026 » (données Banque mondiale Q3 2025)", url: "https://djangui.net/blog/transfert-argent-diaspora-crypto-mobile-money-2026" },
      { name: "Moneco - « Transferts d'argent vers l'Afrique : petit état des lieux en 4 points clés »", url: "https://www.moneco.app/blog/transferts-d-argent-vers-l-afrique-petit-etat-des-lieux-en-4-points-cles/" },
      { name: "Ipsos - « Banque et transferts d'argent : les usages des membres des diasporas africaines »", url: "https://www.ipsos.com/fr-fr/banque-et-transferts-dargent-les-usages-des-membres-des-diasporas-africaines" },
      { name: "allAfrica - « Sénégal : les transferts d'argent de la diaspora s'élèvent à 2 211 milliards de FCFA en 2024 »", url: "https://fr.allafrica.com/stories/202512170478.html" },
    ],
    body: [
      P(`La diaspora africaine envoie plus de 100 milliards de dollars par an vers le continent ; l'Afrique subsaharienne en reçoit à elle seule plus de 50 milliards. Ces montants dépassent, pour de nombreux pays, l'aide publique au développement et les investissements directs étrangers.`),
      P(`Le coût reste élevé. Selon les données de la Banque mondiale pour le troisième trimestre 2025, envoyer 200 euros vers l'Afrique subsaharienne revient en moyenne à 8,46 % de frais. Sur l'ensemble des flux, cela représente plus de 8 milliards de dollars prélevés chaque année. Les opérateurs historiques facturent souvent 7 à 10 %.`),
      P(`Des alternatives se développent : services spécialisés diaspora (souvent sous 1 à 2 % sur les corridors France-UEMOA), mobile money international, stablecoins et tontines numériques. Reste que les publics les plus âgés continuent de privilégier l'agence physique, gage de confiance et de maillage jusqu'au village.`),
    ],
  },
  {
    slug: "immobilier-diaspora-premier-moteur-marche",
    title: "Immobilier africain : la diaspora est devenue le premier moteur du marché",
    standfirst:
      "Banques et plateformes se disputent l'épargne des Africains de l'étranger. UBA a lancé en février une offre dédiée ; le salon SIIMEA 2026 confirme des attentes plus exigeantes.",
    volet: "economie",
    kind: "info",
    author: "La rédaction",
    role: "Économie",
    date: "2026-08-18",
    reading: 5,
    featured: "top",
    tags: ["Immobilier", "Investissement", "Diaspora"],
    sources: [
      { name: "Agence Ecofin - « UBA lance une plateforme bancaire et d'investissement dédiée à la diaspora africaine »", url: "https://www.agenceecofin.com/actualites-finance/1702-135874-uba-lance-une-plateforme-bancaire-et-d-investissement-dediee-a-la-diaspora-africaine" },
      { name: "Les Afriques - « Immobilier, business, agriculture : où la diaspora investit-elle ? »", url: "https://lesafriques.com/2026/05/immobilier-business-agriculture-diaspora-africaine/" },
      { name: "Radiance Immobilier - « SIIMEA 2026 : ce que révèle le marché immobilier africain »", url: "https://radianceimmobilier.com/siimea-2026-ce-que-revele-reellement-le-marche-immobilier-africain-et-les-nouvelles-attentes-des-investisseurs-de-la-diaspora/" },
      { name: "Residomia - « Immobilier en Afrique : les attentes des investisseurs de la diaspora »", url: "https://residomia.com/immobilier-en-afrique-les-attentes-des-investisseurs-de-la-diaspora/" },
    ],
    body: [
      P(`« Aujourd'hui, un acteur majeur dicte la cadence du marché : la diaspora », résume Les Afriques. L'immobilier reste le placement préféré des Africains de l'étranger, devant le commerce et l'agriculture, mais c'est aussi celui où la distance amplifie le plus les risques : intermédiaire défaillant, titre foncier flou, coûts cachés, absence de suivi.`),
      P(`Les acteurs financiers s'engouffrent dans la brèche. Le groupe nigérian UBA a annoncé en février 2026 une plateforme bancaire et d'investissement dédiée à la diaspora (banque, placements, assurance, retraite, immobilier), avec l'ambition de transformer ces capitaux en « investissements structurés et de long terme ». Des plateformes comme Residomia ou AfricaWorks Investment Partners proposent, elles, de faire le pont entre un compte européen et un actif sur le continent.`),
      P(`Le salon SIIMEA 2026 a confirmé une évolution des attentes : les investisseurs de la diaspora réclament davantage de transparence, de garanties juridiques et de gestion locative professionnelle avant de signer.`),
    ],
  },
  {
    slug: "entrepreneurs-franco-africains-reconnaissance-cese",
    title: "Entrepreneurs franco-africains : 80 000 entreprises et une reconnaissance qui s'installe",
    standfirst:
      "Le 9 avril 2026, le Conseil économique, social et environnemental a ouvert ses portes aux entrepreneurs des diasporas francophones. Un signal, après des années de travail des réseaux.",
    volet: "economie",
    kind: "info",
    author: "La rédaction",
    role: "Économie",
    date: "2026-08-14",
    reading: 4,
    tags: ["Entrepreneuriat", "Réseaux", "France"],
    sources: [
      { name: "Ambassade Afrique - « Les entrepreneurs des diasporas francophones s'invitent au cœur de la République »", url: "https://ambassade-afrique.fr/les-entrepreneurs-des-diasporas-francophones-sinvitent-au-coeur-de-la-republique/" },
      { name: "Les Afriques - « Diaspora africaine en France : emploi et mobilité professionnelle »", url: "https://lesafriques.com/2026/06/diaspora-africaine-france-professions-emploi-mobilite-professionnelle/" },
      { name: "Proparco (AFD) - « Entrepreneurs from the diaspora are ramping up innovation-led development in Africa »", url: "https://www.proparco.fr/en/article/entrepreneurs-diaspora-are-ramping-innovation-led-development-africa" },
      { name: "REDA - Réseau des Entrepreneurs de la Diaspora Africaine", url: "https://fr.linkedin.com/company/reda-r%C3%A9seau-des-entrepreneurs-de-la-diaspora-africaine" },
    ],
    body: [
      P(`On estime à plus de 80 000 le nombre d'entreprises créées ou codirigées en France en 2026 par des entrepreneurs d'origine africaine, du petit commerce de quartier à la start-up panafricaine, avec une concentration dans la fintech, la restauration et le commerce international.`),
      P(`Le 9 avril 2026, le Conseil économique, social et environnemental (CESE) a accueilli des entrepreneurs issus des diasporas francophones de plusieurs continents - une reconnaissance institutionnelle inédite d'un rôle économique longtemps resté dans l'angle mort.`),
      P(`Ce mouvement s'appuie sur des réseaux structurés : REDA (Réseau des Entrepreneurs de la Diaspora Africaine), Club Efficience, le programme MEET Africa financé par l'AFD, ou encore les rendez-vous Business Africa, dont l'édition récente a réuni près de 300 exposants et 4 500 participants entre Paris et Dakar.`),
    ],
  },

  // ─────────────────────────────  EMPLOI  ─────────────────────────────
  {
    slug: "europe-deux-millions-postes-vacants-talent-pool",
    title: "Deux millions de postes vacants : l'Europe ouvre sa « réserve de talents » aux pays tiers",
    standfirst:
      "Santé, informatique, ingénierie, logistique : 72 % des employeurs européens peinent à recruter. La Commission européenne met en place un « Talent Pool » pour connecter employeurs et candidats hors UE.",
    volet: "emploi",
    kind: "info",
    author: "La rédaction",
    role: "Emploi",
    date: "2026-08-26",
    reading: 5,
    featured: "top",
    tags: ["Métiers en tension", "UE", "Mobilité"],
    sources: [
      { name: "allAfrica - « Décrochez un emploi en Europe via le réservoir de talents de l'UE »", url: "https://fr.allafrica.com/stories/202603160031.html" },
      { name: "ManpowerGroup - « La pénurie mondiale de talents atteint un niveau critique »", url: "https://newsroom.manpowergroup.fr/la-penurie-mondiale-de-talents-atteint-un-niveau-critique-competence-ia/?lang=fr" },
      { name: "afri-carrieres - « Comment trouver un travail en Europe depuis l'Afrique francophone en 2026 »", url: "https://afri-carrieres.com/2026/05/comment-trouver-un-travail-en-europe.html" },
      { name: "Juritravail - « Liste des métiers en tension 2026 »", url: "https://www.juritravail.com/Actualite/difficultes-a-recruter-comment-faire-face-au-manque-de-main-d-oeuvre/Id/376042" },
    ],
    body: [
      P(`L'Union européenne comptait environ deux millions de postes vacants début 2026 (Eurostat), et 72 % des employeurs déclarent des difficultés d'embauche. Les tensions les plus fortes concernent la santé, l'informatique - les compétences en intelligence artificielle sont devenues les plus recherchées et les plus difficiles à pourvoir - l'ingénierie et la logistique.`),
      P(`Pour y répondre, la Commission européenne déploie le « Talent Pool » (réserve de talents) : une plateforme en ligne gratuite où les employeurs des États membres pourront publier leurs offres dans les métiers en pénurie et être mis en relation avec des candidats de pays hors UE.`),
      P(`Concrètement, la France recherche surtout des infirmiers et des aides-soignants, la Belgique des profils de conduite et de logistique, les Pays-Bas de la santé et de l'IT. Les accompagnateurs spécialisés estiment qu'un dossier solide (CV aux normes locales, LinkedIn, agence sérieuse) aboutit généralement en trois à six mois.`),
    ],
  },
  {
    slug: "soignants-france-belgique-recrutement-afrique",
    title: "Soignants : la France et la Belgique recrutent activement en Afrique francophone",
    standfirst:
      "Infirmiers et aides-soignants figurent en tête des besoins hospitaliers. Des agences spécialisées structurent des filières de recrutement entre l'Afrique de l'Ouest et l'Europe.",
    volet: "emploi",
    kind: "info",
    author: "La rédaction",
    role: "Emploi",
    date: "2026-08-19",
    reading: 4,
    tags: ["Santé", "Recrutement", "Belgique"],
    sources: [
      { name: "Agence Recrutement Médical - « Recrutement infirmier international Belgique »", url: "https://agencerecrutementmedical.com/recrutement-infirmier-international-belgique-sante/" },
      { name: "afri-carrieres - « Comment trouver un travail en Europe depuis l'Afrique francophone en 2026 »", url: "https://afri-carrieres.com/2026/05/comment-trouver-un-travail-en-europe.html" },
      { name: "ManpowerGroup - pénurie de talents 2026", url: "https://newsroom.manpowergroup.fr/la-penurie-mondiale-de-talents-atteint-un-niveau-critique-competence-ia/?lang=fr" },
      { name: "Medination - offres d'emploi infirmier en Belgique", url: "https://medination.be/en/job-offers/nursing" },
    ],
    body: [
      P(`Le secteur santé et action sociale concentre déjà près de 18 % des actifs d'origine subsaharienne en France. La demande ne faiblit pas : établissements publics et privés cherchent des infirmiers diplômés d'État et des aides-soignants, en France comme en Belgique, où plusieurs centaines de postes hospitaliers restent ouverts.`),
      P(`Des agences se sont spécialisées dans le recrutement infirmier international : elles accompagnent l'établissement depuis la définition du besoin jusqu'à la présélection, et le candidat sur la reconnaissance du diplôme, l'inscription à l'ordre et les démarches de séjour.`),
      P(`Pour les candidats, les points de vigilance restent les mêmes : vérifier le statut réel proposé (contrat, rémunération, prise en charge du logement à l'arrivée), la reconnaissance effective du diplôme, et se méfier des intermédiaires facturant des « frais de placement » aux candidats.`),
    ],
  },
  {
    slug: "afrique-francophone-poste-numerique-sur-trois-vacant",
    title: "En Afrique francophone, un poste numérique sur trois reste vacant plus de 90 jours",
    standfirst:
      "Le continent vit un paradoxe : un chômage élevé coexiste avec une pénurie de compétences en informatique, santé, finance et logistique. La formation devient le principal goulot d'étranglement.",
    volet: "emploi",
    kind: "info",
    author: "La rédaction",
    role: "Emploi",
    date: "2026-08-12",
    reading: 4,
    tags: ["Compétences", "Numérique", "Formation"],
    sources: [
      { name: "Talenteum - « L'avenir du travail en Afrique : construire des écosystèmes de talents »", url: "https://talenteum.com/fr/lavenir-du-travail-en-afrique-construire-ecosystemes-talents-resilients-inclusifs-sans-frontieres/" },
      { name: "afri-carrieres - marché de l'emploi Afrique francophone 2026", url: "https://afri-carrieres.com/2026/05/comment-trouver-un-travail-en-europe.html" },
      { name: "TechCabal - « Ce que les investisseurs attendent de l'Afrique francophone en 2026 »", url: "https://techcabal.com/fr/2026/01/14/Les-investisseurs-francophones-africains-recherchent-des-investissements-en-profondeur./" },
    ],
    body: [
      P(`« L'Afrique fait face à un paradoxe : un chômage élevé coexiste avec une pénurie de talents dans des secteurs clés - informatique, santé, finance, logistique, service client », résume Talenteum. En Afrique francophone, un poste numérique sur trois reste non pourvu pendant plus de 90 jours.`),
      P(`Ce décalage nourrit deux dynamiques opposées : d'un côté l'émigration de profils qualifiés vers l'Europe et le Canada ; de l'autre le développement du travail à distance pour des employeurs étrangers, qui permet à des ingénieurs de Dakar ou d'Abidjan de rester tout en accédant à des salaires internationaux.`),
      P(`Les acteurs de la formation - écoles de code, bootcamps, programmes d'alternance - se multiplient, mais peinent encore à absorber la demande. Plusieurs fonds d'investissement conditionnent désormais leur soutien aux start-up à un volet formation.`),
    ],
  },

  // ─────────────────────────────  SOCIÉTÉ  ─────────────────────────────
  {
    slug: "etudiants-africains-france-ressources-877-euros",
    title: "Étudiants africains en France : le seuil de ressources exigé passe à 877 € par mois",
    standfirst:
      "Depuis le 1er août 2026, le montant minimum grimpe de 615 à 877,50 € mensuels, soit 10 530 € sur l'année. S'y ajoute, depuis janvier, un examen civique et un niveau A2 en français pour la carte pluriannuelle.",
    volet: "societe",
    kind: "info",
    author: "La rédaction",
    role: "Société",
    date: "2026-08-27",
    reading: 5,
    featured: "top",
    tags: ["Études", "Visa", "France"],
    sources: [
      { name: "Africa Radio - « Visa étudiant : la France relève à 877,50 € les ressources exigées »", url: "https://www.africaradio.com/actualite-116052-visa-etudiant-la-france-releve-a-877-50-par-mois-les-ressources-exigees" },
      { name: "Le360 - « Étudiants africains en France : l'exigence minimale grimpe à 877 euros par mois »", url: "https://fr.le360.ma/societe/etudiants-africains-en-france-pour-le-visa-lexigence-minimale-grimpe-a-877-euros-par-mois_E3EHFO2KFJGZFDP2EJVHOWSAZY/" },
      { name: "Thotis - « Frais d'inscription en France pour les étudiants non-européens en 2026 »", url: "https://thotismedia.com/frais-dinscription-en-france-pour-les-etudiants-non-europeens-en-2026-voici-ce-quil-faut-savoir/" },
      { name: "La Nouvelle Tribune - « Les étudiants africains devront réunir jusqu'à 25 000 € pour l'obtention du visa »", url: "https://lanouvelletribune.info/2026/07/france-les-etudiants-africains-devront-reunir-jusqua-25-000-e-pour-lobtention-du-visa/" },
    ],
    body: [
      P(`Depuis le 1er août 2026, le montant minimum de ressources exigé pour une demande de séjour étudiant en France est passé de 615 à 877,50 euros par mois, soit 10 530 euros sur l'année, contre 7 380 auparavant - une hausse de 3 150 euros.`),
      P(`À cela s'ajoutent des frais d'inscription différenciés pour les non-Européens (2 770 euros en licence, 3 969 en master, plus 105 euros de CVEC) et un logement de 400 à 900 euros mensuels selon la ville. Certains consulats demandent désormais des justificatifs de ressources pouvant atteindre 25 000 euros pour une première année.`),
      P(`Autre changement, entré en vigueur le 1er janvier 2026 : la première délivrance d'une carte de séjour pluriannuelle exige la réussite d'un examen civique (score minimum de 80 %) et la justification d'un niveau A2 en français.`),
      P(`Les associations étudiantes alertent sur un effet de tri social : à barème constant, ce sont les familles les plus modestes, souvent celles qui comptent sur la réussite d'un enfant à l'étranger, qui se retrouvent exclues.`),
    ],
  },
  {
    slug: "canada-immigration-francophone-afrique-cible-2026",
    title: "Le Canada mise sur l'immigration francophone d'Afrique : cible de 9 % en 2026, 12 % en 2029",
    standfirst:
      "La majorité des immigrants francophones qui s'installent hors Québec viennent d'Afrique. Ottawa a dépassé sa cible en 2025 et structure un guichet de services pré-arrivée sur le continent.",
    volet: "societe",
    kind: "info",
    author: "La rédaction",
    role: "Société",
    date: "2026-08-21",
    reading: 5,
    featured: "top",
    tags: ["Canada", "Immigration", "Francophonie"],
    sources: [
      { name: "IRCC / Canada.ca - « CIMM : Francophone Immigration, 23 mars 2026 »", url: "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/committees/cimm-mar-23-2026/francophone-immigration.html" },
      { name: "Canada.ca - « Canada exceeded its Francophone immigration target for 2025 »", url: "https://www.canada.ca/en/immigration-refugees-citizenship/news/2026/01/canada-exceeded-its-francophone-immigration-target-for-2025.html" },
      { name: "ircc.com - « Immigration au Canada depuis l'Afrique francophone »", url: "https://ircc.com/fr/news/immigration-canada-afrique-francophone" },
      { name: "TCF Canada Formation - « Immigrer au Canada depuis l'Afrique francophone : guide 2025-2026 »", url: "https://www.tcf-canada-formation.com/blog/immigration-canada-depuis-afrique-guide-complet-2025" },
    ],
    body: [
      P(`Le Plan des niveaux d'immigration 2026-2028 du Canada fixe des cibles de résidents permanents francophones hors Québec de 9 % en 2026, 9,5 % en 2027 et 10,5 % en 2028, avec un objectif de 12 % en 2029. En 2025, Immigration, Réfugiés et Citoyenneté Canada (IRCC) a atteint 8,9 %, dépassant sa cible.`),
      P(`La plupart de ces immigrants francophones viennent d'Afrique. IRCC promeut activement cette immigration sur le continent, en lien avec les communautés francophones canadiennes.`),
      P(`Un guichet unique de services pré-arrivée, « Connexions Francophones », propose un accueil physique au Maroc et des services en ligne en Algérie, au Cameroun, en Côte d'Ivoire et au Sénégal : préparation à l'installation, reconnaissance des diplômes, mise en relation avec les employeurs et les communautés d'accueil.`),
    ],
  },

  // ─────────────────────────────  POLITIQUE  ─────────────────────────────
  {
    slug: "municipales-2026-diaspora-vie-locale-france",
    title: "Municipales 2026 : la diaspora africaine s'installe dans la vie politique locale française",
    standfirst:
      "Aux scrutins des 15 et 22 mars, la diaspora congolaise comptait déjà plus d'une trentaine d'élus en France. Emmanuel Macron dit vouloir « mobiliser nos diasporas encore davantage ».",
    volet: "politique",
    kind: "info",
    author: "La rédaction",
    role: "Politique",
    date: "2026-08-16",
    reading: 4,
    tags: ["Élections", "Représentation", "France"],
    sources: [
      { name: "allAfrica - « Municipales 2026 en France : la diaspora africaine, un acteur désormais incontournable de la vie locale »", url: "https://fr.allafrica.com/stories/202604020141.html" },
      { name: "Jeune Afrique - rubrique Diasporas", url: "https://www.jeuneafrique.com/rubriques/diasporas/" },
      { name: "Observatoire de l'immigration et de la démographie - « L'immigration subsaharienne : une spécificité française en pleine croissance »", url: "https://observatoire-immigration.fr/immigration-subsaharienne/" },
    ],
    body: [
      P(`Aux élections municipales françaises des 15 et 22 mars 2026, la présence de candidats et d'élus issus des diasporas africaines s'est confirmée. La seule diaspora congolaise comptait plus d'une trentaine d'élus à travers le pays, signe d'un ancrage progressif dans la vie politique locale.`),
      P(`Ce mouvement accompagne une réalité démographique : plus de 1,5 million de ressortissants africains résident en France en 2026, et la diaspora y est de plus en plus visible dans la santé, l'éducation, la technologie et l'entrepreneuriat - loin du cliché des emplois peu qualifiés.`),
      P(`Le 8 janvier 2026, lors de son discours aux ambassadeurs, Emmanuel Macron a affirmé vouloir « mobiliser nos diasporas encore davantage », en qualifiant « le partenariat africain » de « clé ». Reste à savoir, pour les intéressés, si cette mobilisation se traduira par des droits et des moyens, ou seulement par des discours.`),
    ],
  },
  {
    slug: "canada-cote-ivoire-corridor-commercial-2026",
    title: "Canada-Côte d'Ivoire : un protocole pour structurer un corridor commercial à 1,2 milliard",
    standfirst:
      "Signé le 6 août 2026 entre chambres de commerce, l'accord s'inscrit dans la première Stratégie du Canada pour l'Afrique, dont Ottawa a marqué le premier anniversaire en mars.",
    volet: "politique",
    kind: "info",
    author: "La rédaction",
    role: "Politique",
    date: "2026-08-11",
    reading: 4,
    tags: ["Canada", "Commerce", "Côte d'Ivoire"],
    sources: [
      { name: "notreafrik - « Commerce Canada-Côte d'Ivoire : un accord signé sur fond de record à 1,2 milliard »", url: "https://notreafrik.com/commerce-canada-cote-divoire-protocole-entente-record-bilateral/" },
      { name: "Affaires mondiales Canada - « Stratégie du Canada pour l'Afrique »", url: "https://www.international.gc.ca/gac-amc/publications/transparency-transparence/canada-africa-strategy-strategie-afrique.aspx?lang=fra" },
      { name: "Le Devoir - « Le Canada et l'Afrique doivent passer du dialogue à l'action »", url: "https://www.ledevoir.com/opinion/idees/982529/canada-afrique-doivent-passer-dialogue-action" },
      { name: "Excellence industrielle - « L'Afrique : une nouvelle priorité dans la stratégie économique du Canada »", url: "https://excellence-industrielle.ca/nouvelles/lafrique-priorite-strategie-economique/" },
    ],
    body: [
      P(`La Chambre de commerce Canada-Afrique et la Chambre de commerce Canada-Côte d'Ivoire ont signé le 6 août 2026 un protocole d'entente destiné à structurer leur collaboration et à dynamiser un corridor commercial qui a atteint 1,2 milliard de dollars d'échanges bilatéraux.`),
      P(`L'accord s'inscrit dans la première Stratégie du Canada pour l'Afrique, dont le gouvernement a souligné le premier anniversaire en mars 2026. Ottawa entend développer les liaisons aériennes, le commerce et les projets de sécurité, et s'appuie sur un Service des délégués commerciaux fort de 53 agents répartis dans 20 bureaux sur le continent.`),
      P(`La présence à Ottawa du président de la Banque africaine de développement et du secrétaire général de la ZLECAf a illustré, ces derniers mois, un dialogue qui « gagne en profondeur ». Les critiques, dont Le Devoir, appellent toutefois le Canada à « passer du dialogue à l'action ».`),
    ],
  },

  // ─────────────────────────────  INNOVATION  ─────────────────────────────
  {
    slug: "startups-francophones-208-millions-t1-2026",
    title: "Start-up africaines francophones : 208 millions de dollars levés au premier trimestre 2026",
    standfirst:
      "La fintech reste le secteur le plus actif, avec 20 opérations sur 59. L'écosystème demeure concentré, mais des fonds dédiés à l'amorçage francophone se mettent en place.",
    volet: "innovation",
    kind: "info",
    author: "La rédaction",
    role: "Innovation",
    date: "2026-08-13",
    reading: 4,
    tags: ["Start-up", "Fintech", "Financement"],
    sources: [
      { name: "Ocean's News - « Startups africaines : top 5 des plus grandes levées de fonds au T1 2026 »", url: "https://oceans-news.com/levees-de-fonds-startups-africaines-t1-2026/" },
      { name: "Tech in Africa - « Les investisseurs d'Afrique francophone souhaitent approfondir l'écosystème en 2026 »", url: "https://www.techinafrica.fr/apres-dimportants-cycles-de-financement-les-investisseurs-dafrique-francophone-souhaitent-approfondir-lecosysteme-en-2026/" },
      { name: "Les Afriques - « Startups en Afrique francophone : pays, secteurs et financements »", url: "https://lesafriques.com/2026/05/startups-afrique-francophone-pays-secteurs-financements/" },
      { name: "afri-carrieres - « Digital Africa Seed Fund 2026 »", url: "https://afri-carrieres.com/opportunites/digital-africa-seed-fund/" },
    ],
    body: [
      P(`Les start-up d'Afrique francophone ont levé au moins 450 millions de dollars sur l'ensemble de 2025, principalement en fintech, mobilité et services liés au climat. Au premier trimestre 2026, la fintech concentre 20 des 59 opérations recensées, pour environ 208 millions de dollars.`),
      P(`L'écosystème reste très concentré et le pré-amorçage sous-capitalisé. Des instruments dédiés émergent : en mars 2026, la Banque africaine de développement a investi 6,5 millions d'euros dans le fonds Saviu II, orienté vers les start-up en phase seed en Afrique de l'Ouest et centrale francophone ; le Digital Africa Seed Fund propose jusqu'à 2 millions d'euros aux jeunes pousses early-stage.`),
      P(`Les secteurs jugés les plus solides : fintech, outils de gestion, commerce B2B, santé, éducation, agritech, logistique et énergie légère. Plusieurs de ces entreprises sont cofondées par des membres de la diaspora, qui apportent capital, réseau et accès aux marchés européens.`),
    ],
  },

  // ─────────────────────────────  CULTURE  ─────────────────────────────
  {
    slug: "creation-diasporique-saison-2026-archipels",
    title: "« Archipels africains » : la création diasporique fait sa saison",
    standfirst:
      "Du Village des Arts Africains de Toulouse aux panoramas de cinéma parisiens, la scène afro-descendante s'affirme, entre mémoire coloniale, traditions orales et succès mondiaux.",
    volet: "culture",
    kind: "info",
    author: "La rédaction",
    role: "Culture",
    date: "2026-08-23",
    reading: 3,
    tags: ["Arts", "Cinéma", "Festivals"],
    sources: [
      { name: "Africlap - Village des Arts Africains, Toulouse-Occitanie", url: "https://www.africlap.fr/" },
      { name: "Mondafrique - « Notre semaine culturelle débute avec le Panorama des cinémas à Paris »", url: "https://mondafrique.com/loisirs-culture/notre-semaine-culturelle-debute-avec-le-panorama-des-cinemas-a-paris/" },
      { name: "Africultures - Les mondes en relations", url: "https://africultures.com/" },
      { name: "Coalition française pour la diversité culturelle - Prix de la diversité culturelle 2026", url: "https://www.coalitionfrancaise.org/appel-a-candidatures-prix-de-la-diversite-culturelle-2026" },
    ],
    body: [
      P(`Pour sa 13e édition, du 19 au 23 août 2026, le Village des Arts Africains de Toulouse a réuni artistes, chercheurs, musiciens, écrivains et artisans autour du thème « Archipels africains » - une invitation à penser les mondes insulaires et diasporiques ensemble.`),
      P(`À Paris, l'Institut du monde arabe a tenu la 21e édition de son Panorama des cinémas du Maghreb et du Moyen-Orient, du 25 mars au 12 avril, autour de films de voix émergentes et confirmées.`),
      P(`La création africaine et ses diasporas gagnent en visibilité par la littérature, le cinéma, la musique et les festivals, sur des sujets contemporains qui articulent mémoire coloniale, traditions orales et reconnaissance internationale. Plusieurs prix - dont le Prix de la diversité culturelle 2026 - ont ouvert leurs candidatures.`),
    ],
  },

  // ─────────────────────────────  OPINIONS  ─────────────────────────────
  {
    slug: "opinion-diaspora-pas-un-guichet-un-investisseur",
    title: "« La diaspora n'est pas un guichet, c'est un investisseur »",
    standfirst:
      "Tribune. Diaspora bonds, plateformes immobilières, forums officiels : les États et les institutions courtisent enfin l'épargne des Africains de l'étranger. Encore faut-il leur offrir des droits, pas seulement des produits.",
    volet: "opinions",
    kind: "article",
    author: "Nadège Etoa",
    role: "Autrice",
    date: "2026-08-15",
    reading: 4,
    tags: ["Débat", "Diaspora", "Économie"],
    sources: [
      { name: "Afrique Renouveau (ONU) - « Les transferts d'argent de la diaspora : une source de développement ? »", url: "https://africarenewal.un.org/fr/magazine/les-transferts-dargent-de-la-diaspora-une-source-de-developpement" },
      { name: "Ambassade Afrique - entrepreneurs des diasporas francophones au CESE", url: "https://ambassade-afrique.fr/les-entrepreneurs-des-diasporas-francophones-sinvitent-au-coeur-de-la-republique/" },
      { name: "Confidentiel Afrique - « Mali : le pari de faire de l'investissement structurant avec l'argent de sa diaspora »", url: "https://confidentielafrique.com/mali-le-pari-de-faire-de-linvestissement-structurant-avec-largent-de-sa-diaspora-confidentiel-afrique/" },
    ],
    body: [
      P(`Pendant des décennies, l'argent de la diaspora a été traité comme une manne : régulier, silencieux, sans contrepartie. On mesurait les milliards reçus ; on ne mesurait jamais ce qu'ils coûtaient à ceux qui les envoyaient.`),
      P(`2026 marque un tournant de vocabulaire. Le Burkina Faso émet un « Diaspora Bond », UBA lance une plateforme d'investissement dédiée, le CESE français reçoit les entrepreneurs des diasporas, le Mali tient son forum. La diaspora devient « partenaire », « investisseur », « levier ».`),
      P(`Très bien. Mais un investisseur exige des garanties : un cadre juridique lisible, des titres fonciers sécurisés, une fiscalité stable, et une voix - au conseil d'administration comme dans l'isoloir. Tant que l'on demandera à la diaspora de financer sans décider, on lui parlera encore comme à un guichet.`),
    ],
  },

  // ─────────────────────────────  AGENDA  ─────────────────────────────
  {
    slug: "agenda-conference-economique-africaine-abidjan",
    title: "Conférence économique africaine 2026 - Abidjan",
    standfirst:
      "La BAD, le PNUD et l'OCDE réunissent les principaux dirigeants économiques du continent autour du thème « Renforcer l'autonomie géopolitique et la résilience commerciale de l'Afrique ».",
    volet: "agenda",
    kind: "agenda",
    author: "La rédaction",
    role: "Agenda",
    date: "2026-08-10",
    reading: 1,
    eventStart: "2026-07-09",
    eventEnd: "2026-07-11",
    place: "Abidjan, Côte d'Ivoire",
    price: "Sur inscription",
    tags: ["Forum", "BAD", "Abidjan"],
    sources: [
      { name: "Banque africaine de développement - « Abidjan accueille la Conférence économique africaine 2026 »", url: "https://www.afdb.org/fr/news-and-events/press-releases/la-conference-economique-africaine-2026-souvre-abidjan-pour-explorer-les-voies-dune-afrique-plus-influente-dans-un-monde-multipolaire-95369" },
    ],
    body: [
      P(`Organisée conjointement par la BAD, le PNUD et l'OCDE, la Conférence économique africaine est l'un des grands rendez-vous d'analyse du continent. L'édition 2026 accueille aussi le lancement du Réseau africain des économistes en chef (ACE-Network).`),
    ],
  },
  {
    slug: "agenda-african-digital-week-abidjan",
    title: "African Digital Week 2026 - Abidjan",
    standfirst:
      "Un rendez-vous phare pour positionner l'Afrique francophone dans la course aux technologies émergentes : IA, cloud souverain, cybersécurité, financement.",
    volet: "agenda",
    kind: "agenda",
    author: "La rédaction",
    role: "Agenda",
    date: "2026-08-09",
    reading: 1,
    eventStart: "2026-04-10",
    eventEnd: "2026-04-15",
    place: "Abidjan, Côte d'Ivoire",
    price: "Pass à partir de 50 000 FCFA",
    tags: ["Numérique", "IA", "Abidjan"],
    sources: [
      { name: "Digital Africa - « African Digital Week 2026 : l'Afrique francophone à la conquête des technologies émergentes »", url: "https://digital-africa.tech/african-digital-week-2026-abidjan-veut-imposer-l-afrique-francophone-dans-la-course-aux-technologies-emergentes/" },
    ],
    body: [
      P(`L'African Digital Week entend faire d'Abidjan une place forte du numérique francophone. Au programme : conférences, hackathons, rencontres investisseurs et démonstrations autour de l'intelligence artificielle et des infrastructures souveraines.`),
    ],
  },
  {
    slug: "agenda-forum-investissement-industriel-dakar",
    title: "Forum de l'investissement industriel de Dakar (DIIF 2026)",
    standfirst:
      "Une journée dédiée à la promotion de l'investissement industriel au Sénégal, avec porteurs de projets, financeurs et pouvoirs publics.",
    volet: "agenda",
    kind: "agenda",
    author: "La rédaction",
    role: "Agenda",
    date: "2026-08-08",
    reading: 1,
    eventStart: "2026-04-02",
    eventEnd: "2026-04-02",
    place: "Dakar, Sénégal",
    price: "Sur invitation / inscription",
    tags: ["Industrie", "Investissement", "Dakar"],
    sources: [
      { name: "allAfrica - « DIIF 2026 : Dakar au cœur de la promotion de l'investissement industriel »", url: "https://fr.allafrica.com/stories/202603310715.html" },
    ],
    body: [
      P(`Le DIIF réunit à Dakar les acteurs de la chaîne industrielle : promoteurs, banques de développement, fonds, agences de promotion des investissements et ministères. Objectif : accélérer la concrétisation de projets manufacturiers.`),
    ],
  },
  {
    slug: "agenda-forum-affaires-ue-corridors-afrique-ouest",
    title: "Forum d'affaires UE - corridors stratégiques de l'Afrique de l'Ouest",
    standfirst:
      "Transport, logistique, intégration régionale, infrastructures : trois jours pour rapprocher investisseurs européens et ouest-africains autour des grands axes commerciaux.",
    volet: "agenda",
    kind: "agenda",
    author: "La rédaction",
    role: "Agenda",
    date: "2026-08-07",
    reading: 1,
    eventStart: "2026-03-30",
    eventEnd: "2026-04-01",
    place: "Abidjan, Côte d'Ivoire",
    price: "Sur inscription",
    tags: ["UE", "Infrastructures", "Logistique"],
    sources: [
      { name: "Agence Ivoirienne de Presse - « Le forum d'affaires UE sur les corridors stratégiques de l'Afrique de l'Ouest »", url: "https://www.aip.ci/324667/cote-divoire-aip-le-forum-daffaires-ue-sur-les-corridors-strategiques-de-lafrique-de-louest-prevue-du-30-mars-au-1%E1%B5%89%CA%B3-avril-2026-a-abidjan/" },
    ],
    body: [
      P(`Ce forum vise à stimuler les investissements entre l'Union européenne et l'Afrique de l'Ouest dans les transports, la logistique, l'intégration régionale et les infrastructures stratégiques - autant de maillons qui conditionnent la réussite de la ZLECAf.`),
    ],
  },

  // ─────────────────────────────  PORTRAIT  ─────────────────────────────
  {
    slug: "portrait-boulanger-filiere-fonio",
    title: "De Montreuil à Bougouni : un boulanger monte sa filière fonio",
    standfirst:
      "Portrait - illustratif. Comment un artisan de Seine-Saint-Denis a bâti une chaîne d'approvisionnement avec des coopératives maliennes pour ses pains vendus en région parisienne.",
    volet: "portrait",
    kind: "portrait",
    author: "La rédaction",
    role: "Portrait",
    date: "2026-08-05",
    reading: 4,
    subject: "Récit illustratif d'une trajectoire d'entrepreneur de la diaspora",
    tags: ["Alimentation", "Filière", "Entrepreneuriat"],
    editorialNote:
      "Ce portrait est un récit illustratif (personnage non nommé) destiné à montrer le format. Les portraits publiés reposeront sur des entretiens réels et vérifiés.",
    body: [
      P(`L'idée est née d'un constat simple : le fonio, céréale ouest-africaine sans gluten, se vendait cher et rare en région parisienne, alors que des coopératives maliennes peinaient à écouler leur production faute de débouchés stables.`),
      P(`Monter la filière a demandé trois ans : contrats, transport, contrôle qualité à l'arrivée, trésorerie tendue la première année. Deux autres boulangeries de Seine-Saint-Denis ont depuis rejoint la commande groupée.`),
      P(`« On m'a dit que c'était romantique et infaisable, raconte l'artisan. C'est faisable. Juste pas rentable tout de suite. »`),
    ],
  },
];

export const PODCASTS = [
  {
    slug: "podcast-ep-01-argent-de-la-maison",
    title: "L'argent de la maison",
    episode: 1,
    standfirst:
      "Envoyer, recevoir, rendre des comptes : trois générations parlent, sans détour, du tabou de l'argent familial et du coût réel des transferts.",
    duration: "38 min",
    date: "2026-08-20",
    guests: "Table ronde enregistrée à Bruxelles",
    body: [
      P(`On chiffre rarement ce que l'on envoie, encore moins ce que ça coûte de dire non. Premier épisode d'une série sur l'économie intime de la diaspora.`),
    ],
  },
  {
    slug: "podcast-ep-02-revenir-pour-de-bon",
    title: "Revenir, pour de bon",
    episode: 2,
    standfirst:
      "Ils avaient un CDI, un appartement, une vie réglée en Europe. Ils ont choisi de rentrer. Récits d'un retour qui ne va pas de soi.",
    duration: "45 min",
    date: "2026-08-06",
    guests: "Reportage à Accra et Dakar",
    body: [
      P(`Logement, école des enfants, regard des proches restés là-bas : ce que personne ne dit avant de faire ses cartons.`),
    ],
  },
  {
    slug: "podcast-ep-03-un-poste-a-pourvoir",
    title: "Un poste à pourvoir",
    episode: 3,
    standfirst:
      "Deux millions d'emplois vacants en Europe, un tiers des postes numériques non pourvus en Afrique francophone : voyage dans le grand décalage du marché du travail.",
    duration: "33 min",
    date: "2026-07-23",
    guests: "Avec des recruteurs et des candidats des deux rives",
    body: [
      P(`Métiers en tension, reconnaissance des diplômes, travail à distance : comment circulent - ou pas - les compétences entre les continents.`),
    ],
  },
];

export const VIDEOS = [
  {
    slug: "video-franciser-son-prenom",
    title: "« On m'a conseillé de franciser mon prénom pour décrocher un entretien »",
    standfirst:
      "Trois candidats, un même réflexe. Format court, sous-titré, tourné à Paris et Lille.",
    duration: "4 min 12",
    date: "2026-08-23",
    format: "Vertical",
    body: [
      P(`Ils ont testé, CV à l'appui : même parcours, prénom différent. Les résultats, et ce qu'en disent les recruteurs interrogés.`),
    ],
  },
  {
    slug: "video-diaspora-bond-mode-emploi",
    title: "Diaspora bond : à quoi ça sert, comment ça marche",
    standfirst:
      "Trois minutes pour comprendre l'emprunt obligataire lancé par le Burkina Faso pour mobiliser l'épargne de sa diaspora.",
    duration: "3 min 30",
    date: "2026-08-11",
    format: "Explainer",
    body: [
      P(`Rendement, durée, risque, fiscalité : ce que l'on signe quand on souscrit, expliqué simplement.`),
    ],
  },
  {
    slug: "video-cours-de-danse-transmission",
    title: "Le cours de danse où l'on transmet plus que des pas",
    standfirst:
      "À Saint-Denis, un atelier intergénérationnel réunit grands-mères et petits-enfants autour des danses du pays.",
    duration: "3 min 55",
    date: "2026-07-27",
    format: "Vertical",
    body: [
      P(`Un mardi soir sur deux, la salle des fêtes se transforme en salle de classe. Ce qui s'y joue dépasse la chorégraphie.`),
    ],
  },
];

// ─────────────────────────────  Helpers  ─────────────────────────────

const bySlug = {};
ARTICLES.forEach((a) => (bySlug[a.slug] = a));

export function getArticle(slug) {
  return bySlug[slug] || null;
}

export function articlesByVolet(slug) {
  return ARTICLES.filter((a) => a.volet === slug).sort(sortByDate);
}

export function latest(n = 12) {
  return [...ARTICLES].sort(sortByDate).slice(0, n);
}

export function featured(kind) {
  return ARTICLES.filter((a) => a.featured === kind).sort(sortByDate);
}

export function syntheses(n = 20) {
  return ARTICLES.filter((a) => a.kind === "info").sort(sortByDate).slice(0, n);
}

export function sortByDate(a, b) {
  return new Date(b.date) - new Date(a.date);
}

export function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

export function formatDateShort(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

export function eventRange(item) {
  if (!item.eventStart) return "";
  const s = new Date(item.eventStart);
  const opts = { day: "numeric", month: "long" };
  if (!item.eventEnd || item.eventEnd === item.eventStart) {
    return s.toLocaleDateString("fr-FR", { ...opts, year: "numeric" });
  }
  const e = new Date(item.eventEnd);
  return `${s.toLocaleDateString("fr-FR", opts)} - ${e.toLocaleDateString("fr-FR", { ...opts, year: "numeric" })}`;
}
