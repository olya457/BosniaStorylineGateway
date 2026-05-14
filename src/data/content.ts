import {assets} from '../assets';
import type {
  ArticleItem,
  LocationItem,
  QuestionnaireCategory,
  QuestionnaireQuestion,
  StoryItem,
} from '../types/content';

export const locations: LocationItem[] = [
  {
    id: 'mostar-old-bridge',
    title: 'Mostar Old Bridge',
    tag: 'Historical Bridge',
    coordinates: {latitude: 43.337, longitude: 17.8156},
    shortDescription:
      'Legendary Ottoman bridge connecting cultures and centuries in the heart of Mostar.',
    fullDescription:
      'The Old Bridge of Mostar, known as Stari Most, is one of the most recognizable historical landmarks in Bosnia and Herzegovina. Originally built in the 16th century during the Ottoman Empire, the bridge became a symbol of connection between different cultures, religions, and communities living along the Neretva River.\n\nThroughout history, the bridge served not only as an architectural masterpiece but also as an important meeting point for merchants, travelers, and local residents. Its elegant stone arch was considered an engineering wonder of its time and remained one of the region’s most iconic structures for centuries.\n\nDuring the Bosnian War in the 1990s, the bridge was destroyed and later carefully reconstructed using traditional methods and original materials. Today, it stands as a UNESCO World Heritage Site and a powerful symbol of resilience, restoration, and cultural unity.',
    image: assets.locationMostarOldBridge,
    accent: '#2d8cff',
  },
  {
    id: 'blagaj-tekke',
    title: 'Blagaj Tekke',
    tag: 'Spiritual Site',
    coordinates: {latitude: 43.2588, longitude: 17.8889},
    shortDescription:
      'Historic dervish monastery built beside a dramatic natural spring.',
    fullDescription:
      'Blagaj Tekke is a centuries-old monastery located at the source of the Buna River beneath towering limestone cliffs. Built during the Ottoman period, the site became an important center of spiritual life and Sufi tradition in the region.\n\nThe monastery’s unique location creates a calm and mystical atmosphere that attracts visitors from around the world. Surrounded by mountains and flowing water, the complex reflects the harmony between architecture and nature that was central to Ottoman design philosophy.\n\nOver time, Blagaj Tekke became one of Bosnia’s most photographed and admired historical destinations. Its preserved architecture, peaceful surroundings, and cultural significance continue to make it one of the country’s most iconic spiritual landmarks.',
    image: assets.locationBlagajTekke,
    accent: '#60c47d',
  },
  {
    id: 'pocitelj',
    title: 'Počitelj',
    tag: 'Ottoman Town',
    coordinates: {latitude: 43.1347, longitude: 17.7322},
    shortDescription:
      'Stone hillside town preserving centuries of Ottoman architecture.',
    fullDescription:
      'Počitelj is a fortified historical town located above the Neretva River in southern Bosnia and Herzegovina. Known for its stone houses, narrow streets, and defensive walls, the town reflects a blend of medieval and Ottoman influences.\n\nDuring Ottoman rule, Počitelj developed into an important cultural and administrative center. Mosques, towers, baths, and traditional homes were built throughout the settlement, creating a distinctive urban landscape that still survives today.\n\nThe town’s elevated position provided protection and strategic control over regional trade routes. Today, Počitelj is considered one of the best-preserved historical towns in the Balkans and remains a popular destination for travelers interested in architecture and history.',
    image: assets.locationPociteljOldTown,
    accent: '#d6a63a',
  },
  {
    id: 'sarajevo-bascarsija',
    title: 'Sarajevo Baščaršija',
    tag: 'Old Town',
    coordinates: {latitude: 43.8595, longitude: 18.4312},
    shortDescription:
      'Historic marketplace where Eastern and Western cultures meet.',
    fullDescription:
      'Baščaršija is the historical center of Sarajevo and one of the oldest marketplaces in the Balkans. Established during the Ottoman era in the 15th century, it became a vibrant hub of trade, craftsmanship, and daily life.\n\nWalking through its narrow streets reveals traditional shops, historic mosques, fountains, and workshops that preserve centuries-old traditions. The district reflects the multicultural identity of Sarajevo, where Ottoman, Austro-Hungarian, and Balkan influences coexist.\n\nBaščaršija remains one of Bosnia’s most important cultural landmarks and continues to attract visitors with its atmosphere, historical architecture, and rich local heritage.',
    image: assets.locationSarajevoBascarsija,
    accent: '#2f8cff',
  },
  {
    id: 'tunnel-of-hope',
    title: 'Tunnel of Hope',
    tag: 'War History',
    coordinates: {latitude: 43.8246, longitude: 18.3475},
    shortDescription:
      'Underground tunnel that helped Sarajevo survive during the siege.',
    fullDescription:
      'The Tunnel of Hope was constructed during the Siege of Sarajevo in the 1990s as a hidden underground connection between the city and the outside world. At a time when Sarajevo was isolated, the tunnel became a critical lifeline for food, medicine, and communication.\n\nBuilt beneath the airport runway, the narrow passage allowed civilians and soldiers to move supplies despite constant danger. Thousands of people passed through the tunnel during the conflict, making it one of the most important survival routes in modern Bosnian history.\n\nToday, parts of the tunnel have been preserved as a museum and memorial dedicated to the resilience and endurance of Sarajevo’s citizens during wartime.',
    image: assets.locationTunnelOfHope,
    accent: '#8b6de8',
  },
  {
    id: 'jajce-fortress',
    title: 'Jajce Fortress',
    tag: 'Medieval Fortress',
    coordinates: {latitude: 44.3422, longitude: 17.27},
    shortDescription:
      'Royal medieval fortress overlooking waterfalls and historic streets.',
    fullDescription:
      'Jajce Fortress stands above the historic town of Jajce and played an important role during the medieval Bosnian Kingdom. The fortress protected royal residences and served as one of the political centers of the region.\n\nThe town below became famous for its unique combination of waterfalls, rivers, and defensive walls. Kings of Bosnia once ruled from this area, and several important historical events connected to the Bosnian monarchy took place here.\n\nToday, visitors can explore stone walls, towers, and scenic viewpoints while learning about the region’s medieval past and cultural significance.',
    image: assets.locationJajceFortress,
    accent: '#d6a63a',
  },
  {
    id: 'vranduk-fortress',
    title: 'Vranduk Fortress',
    tag: 'Fortress',
    coordinates: {latitude: 44.203, longitude: 17.9072},
    shortDescription:
      'Ancient hilltop fortress guarding the Bosna River valley.',
    fullDescription:
      'Vranduk Fortress is a medieval defensive structure located high above the Bosna River. Built to control important trade and military routes, the fortress became one of the key strongholds in central Bosnia.\n\nThe fortress includes towers, walls, and traditional Bosnian architecture that reflect centuries of strategic importance. Over time, different empires and rulers used the site to maintain control over the surrounding region.\n\nToday, Vranduk offers panoramic views and historical exhibitions that introduce visitors to Bosnia’s medieval military heritage.',
    image: assets.locationVrandukFortress,
    accent: '#d6a63a',
  },
  {
    id: 'radimlja-necropolis',
    title: 'Radimlja Necropolis',
    tag: 'Ancient Cemetery',
    coordinates: {latitude: 43.0854, longitude: 17.9608},
    shortDescription:
      'Historic medieval stone tombs covered with mysterious carvings.',
    fullDescription:
      'Radimlja Necropolis is one of the most famous collections of medieval stećci tombstones in Bosnia and Herzegovina. These unique stone monuments date back hundreds of years and contain carvings of symbols, warriors, animals, and daily life scenes.\n\nHistorians continue to study the meanings behind many of the engraved figures and inscriptions found across the cemetery. The site provides valuable insight into medieval Bosnian culture and spiritual traditions.\n\nRecognized as a UNESCO World Heritage Site, Radimlja remains one of the country’s most fascinating archaeological and historical landmarks.',
    image: assets.locationRadimljaNecropolis,
    accent: '#60c47d',
  },
  {
    id: 'travnik-fortress',
    title: 'Travnik Fortress',
    tag: 'Ottoman Fortress',
    coordinates: {latitude: 44.2267, longitude: 17.6658},
    shortDescription:
      'Historic fortress connected to Ottoman governors and Bosnian history.',
    fullDescription:
      'Travnik Fortress overlooks the historic town of Travnik and served as an important administrative center during Ottoman rule. The fortress protected regional authorities and became closely associated with Bosnian governors known as viziers.\n\nThe surrounding town developed into a center of diplomacy, culture, and trade during the Ottoman period. Mosques, traditional houses, and historic buildings continue to preserve the atmosphere of that era.\n\nToday, the fortress remains one of the most visited historical destinations in central Bosnia and offers insight into the region’s political and cultural history.',
    image: assets.locationTravnikFortress,
    accent: '#d6a63a',
  },
  {
    id: 'kravica-waterfalls',
    title: 'Kravica Waterfalls',
    tag: 'Natural Landmark',
    coordinates: {latitude: 43.1561, longitude: 17.6078},
    shortDescription:
      'Scenic waterfall area surrounded by historical trade routes and settlements.',
    fullDescription:
      'Kravica Waterfalls are among the most beautiful natural landmarks in Bosnia and Herzegovina. Located along the Trebižat River, the waterfalls have attracted travelers and local communities for centuries.\n\nHistorically, the surrounding area was connected to regional trade routes that linked inland settlements with the Adriatic coast. Travelers often stopped near the river for rest, water, and shelter during long journeys.\n\nToday, Kravica combines natural beauty with historical atmosphere, offering visitors a peaceful destination connected to the region’s cultural landscape.',
    image: assets.locationKravicaWaterfalls,
    accent: '#60c47d',
  },
];

export const articles: ArticleItem[] = [
  {
    id: 'mostar-old-bridge-legacy',
    title: 'Mostar Old Bridge Legacy',
    category: 'Architecture & Legends',
    shortDescription:
      'A national symbol of resilience, unity, and Bosnia’s multicultural identity.',
    fullDescription:
      'The Old Bridge of Mostar represents far more than historical architecture. For Bosnia and Herzegovina, it became a symbol of coexistence between cultures, religions, and communities that shared the region for centuries. Its connection between the two sides of the city reflected the broader idea of unity within Bosnia itself.\n\nDuring the Bosnian War in the 1990s, the destruction of the bridge shocked the world and became one of the most emotional moments of the conflict. The loss of the structure symbolized the fragmentation and suffering experienced throughout the country during wartime.\n\nIts reconstruction later became an international effort focused on healing, restoration, and reconciliation. Today, the bridge stands not only as a tourist destination, but also as one of the strongest modern symbols of Bosnia’s endurance and cultural survival.',
    statements: [
      {
        text: 'The Old Bridge became a symbol of unity between cultures in Bosnia.',
        answer: true,
      },
      {
        text: 'The bridge was originally built during the Roman Empire.',
        answer: false,
      },
    ],
    image: assets.articleMostarOldBridgeLegacy,
    relatedLocationId: 'mostar-old-bridge',
  },
  {
    id: 'blagaj-spiritual-heritage',
    title: 'Blagaj Spiritual Heritage',
    category: 'Spiritual Heritage',
    shortDescription:
      'An important symbol of Bosnia’s spiritual and cultural diversity.',
    fullDescription:
      'Blagaj Tekke reflects centuries of spiritual tradition that shaped the cultural identity of Bosnia and Herzegovina. The monastery became an important center of Sufi philosophy and Islamic learning during Ottoman rule, influencing local religious and social life.\n\nIts location near the powerful Buna spring strengthened its reputation as a place connected to reflection, harmony, and spirituality. Over generations, the site attracted travelers, scholars, and religious communities from different regions of the Balkans.\n\nFor Bosnia, Blagaj symbolizes the deep connection between religion, architecture, and nature that exists throughout the country’s historical heritage. The preservation of the monastery demonstrates the importance of protecting cultural diversity within Bosnia’s identity.',
    statements: [
      {
        text: 'Blagaj Tekke became known for its spiritual importance during Ottoman rule.',
        answer: true,
      },
      {
        text: 'The monastery was originally built as a military fortress.',
        answer: false,
      },
    ],
    image: assets.articleBlagajSpiritualHeritage,
    relatedLocationId: 'blagaj-tekke',
  },
  {
    id: 'pocitelj-historical-trade-legacy',
    title: 'Počitelj Historical Trade Legacy',
    category: 'Ottoman Routes',
    shortDescription:
      'A preserved reminder of Bosnia’s Ottoman trade and cultural development.',
    fullDescription:
      'Počitelj played an important role in regional trade and administration during Ottoman rule. Its strategic position along the Neretva River allowed it to become a key stopping point for merchants, travelers, and officials moving through the Balkans.\n\nThe town reflects the influence of Ottoman urban planning and architecture that shaped many Bosnian settlements during centuries of imperial control. Stone houses, towers, mosques, and defensive walls demonstrate how Bosnia evolved as part of larger historical trade networks.\n\nFor Bosnia and Herzegovina, Počitelj represents the preservation of historical identity despite political change and conflict. Its survival allows future generations to better understand the country’s multicultural and architectural heritage.',
    statements: [
      {
        text: 'Počitelj developed as an important trade location during Ottoman rule.',
        answer: true,
      },
      {
        text: 'The town was built entirely during the modern industrial era.',
        answer: false,
      },
    ],
    image: assets.articlePociteljTradeLegacy,
    relatedLocationId: 'pocitelj',
  },
  {
    id: 'sarajevo-cultural-crossroads',
    title: 'Sarajevo Cultural Crossroads',
    category: 'Cultural Crossroads',
    shortDescription:
      'A historic meeting point between Eastern and Western civilizations.',
    fullDescription:
      'Sarajevo’s old town became one of the most important multicultural centers in the Balkans. Over centuries, Ottoman, Austro-Hungarian, Slavic, Jewish, and other influences shaped the city into a unique cultural crossroads.\n\nThe coexistence of mosques, churches, synagogues, and marketplaces within the same district reflects Bosnia’s long history of diversity and cultural exchange. This mixture helped form Sarajevo’s reputation as a city where different traditions could exist side by side.\n\nThe city also played a major role in European history during the 20th century. Events connected to Sarajevo influenced international politics and left a lasting impact on both the Balkans and the wider world.',
    statements: [
      {
        text: 'Sarajevo became known for the coexistence of multiple cultures and religions.',
        answer: true,
      },
      {
        text: 'Sarajevo developed without any Ottoman influence.',
        answer: false,
      },
    ],
    image: assets.articleSarajevoCulturalCrossroads,
    relatedLocationId: 'sarajevo-bascarsija',
  },
  {
    id: 'tunnel-of-hope-survival-route',
    title: 'Tunnel of Hope Survival Route',
    category: 'War History',
    shortDescription:
      'A symbol of civilian endurance during one of Bosnia’s darkest periods.',
    fullDescription:
      'The Tunnel of Hope became one of the most important survival routes during the Siege of Sarajevo in the 1990s. At a time when the city was isolated, the tunnel allowed food, medicine, communication, and supplies to enter Sarajevo despite constant danger.\n\nThousands of civilians risked their lives moving through the underground passage. The tunnel represented determination and resistance during a period of extreme hardship for the population of Bosnia and Herzegovina.\n\nFor the country, the tunnel became a symbol of survival and the refusal to surrender under impossible conditions. It reflects the strength and resilience shown by ordinary people throughout the conflict.',
    statements: [
      {
        text: 'The Tunnel of Hope helped transport supplies during the siege of Sarajevo.',
        answer: true,
      },
      {
        text: 'The tunnel was built as a tourist attraction after the war.',
        answer: false,
      },
    ],
    image: assets.articleTunnelOfHopeSurvivalRoute,
    relatedLocationId: 'tunnel-of-hope',
  },
  {
    id: 'jajce-royal-heritage',
    title: 'Jajce Royal Heritage',
    category: 'Royal Heritage',
    shortDescription:
      'One of the most important political centers of medieval Bosnia.',
    fullDescription:
      'Jajce was once a royal center of the medieval Bosnian Kingdom and played a major role in the country’s political history. Bosnian kings ruled from the fortified town, making it one of the most significant locations in the nation’s early statehood.\n\nThe fortress and surrounding settlement became symbols of Bosnia’s medieval independence before Ottoman expansion reached the region. Important political decisions and royal ceremonies took place within the city walls.\n\nFor Bosnia and Herzegovina, Jajce represents the memory of a sovereign Bosnian kingdom and the country’s historical roots before foreign imperial control.',
    statements: [
      {
        text: 'Jajce served as an important royal center in medieval Bosnia.',
        answer: true,
      },
      {
        text: 'Jajce was originally constructed during the Cold War period.',
        answer: false,
      },
    ],
    image: assets.articleJajceRoyalHeritage,
    relatedLocationId: 'jajce-fortress',
  },
  {
    id: 'vranduk-defensive-stronghold',
    title: 'Vranduk Defensive Stronghold',
    category: 'Fortress Memory',
    shortDescription:
      'A strategic fortress that protected central Bosnia for centuries.',
    fullDescription:
      'Vranduk Fortress guarded one of the most important river routes in central Bosnia. Its position above the Bosna River allowed rulers to control movement, trade, and military activity across the region.\n\nThroughout history, different powers strengthened and occupied the fortress due to its strategic importance. The site became part of Bosnia’s defensive network during both medieval and Ottoman periods.\n\nFor Bosnia and Herzegovina, Vranduk symbolizes the importance of territorial defense and the country’s long military history. The fortress reflects how geography influenced the development and protection of Bosnian lands.',
    statements: [
      {
        text: 'Vranduk Fortress controlled an important route along the Bosna River.',
        answer: true,
      },
      {
        text: 'The fortress was designed primarily as a religious monastery.',
        answer: false,
      },
    ],
    image: assets.articleVrandukDefensiveStronghold,
    relatedLocationId: 'vranduk-fortress',
  },
  {
    id: 'radimlja-medieval-memory',
    title: 'Radimlja Medieval Memory',
    category: 'Ancient Memory',
    shortDescription:
      'One of the most important collections of medieval Bosnian tombstones.',
    fullDescription:
      'Radimlja Necropolis preserves a unique form of medieval burial tradition found across Bosnia and Herzegovina. The carved stećci tombstones contain symbols, figures, and inscriptions connected to the beliefs and customs of medieval Bosnian society.\n\nHistorians consider the site one of the country’s most valuable archaeological and cultural treasures. The tombstones provide insight into identity, spirituality, and artistic expression during the medieval period.\n\nFor Bosnia, Radimlja represents continuity between past and present generations. The preservation of the site helps protect an important part of the country’s historical memory and cultural uniqueness.',
    statements: [
      {
        text: 'Radimlja is known for its medieval stone tomb monuments.',
        answer: true,
      },
      {
        text: 'The site was created during the 21st century.',
        answer: false,
      },
    ],
    image: assets.articleRadimljaMedievalMemory,
    relatedLocationId: 'radimlja-necropolis',
  },
  {
    id: 'travnik-vizier-capital',
    title: 'Travnik Vizier Capital',
    category: 'Ottoman Governance',
    shortDescription: 'A former administrative center of Ottoman Bosnia.',
    fullDescription:
      'Travnik served as the residence of Ottoman viziers who governed Bosnia for many years. Because of this role, the town became an important political and cultural center during Ottoman rule.\n\nDiplomats, officials, merchants, and scholars traveled through Travnik, helping shape the region’s administrative and intellectual life. The fortress and surrounding architecture preserve the atmosphere of that historical period.\n\nFor Bosnia and Herzegovina, Travnik represents the country’s connection to Ottoman governance and the development of regional political institutions.',
    statements: [
      {
        text: 'Travnik was historically connected to Ottoman governors known as viziers.',
        answer: true,
      },
      {
        text: 'Travnik became famous as a modern space research center.',
        answer: false,
      },
    ],
    image: assets.articleTravnikVizierCapital,
    relatedLocationId: 'travnik-fortress',
  },
  {
    id: 'kravica-regional-passage',
    title: 'Kravica Regional Passage',
    category: 'Natural Routes',
    shortDescription:
      'A natural landmark connected to Bosnia’s historic travel routes.',
    fullDescription:
      'The Kravica area was historically connected to important travel and trade routes linking inland Bosnia with coastal regions near the Adriatic Sea. Travelers and merchants often passed through the region due to its water sources and natural shelter.\n\nOver time, the waterfalls became associated not only with natural beauty but also with movement, exchange, and regional connection between communities.\n\nFor Bosnia and Herzegovina, Kravica represents the relationship between landscape and historical development. Natural environments often shaped settlement patterns, transportation, and communication across the country.',
    statements: [
      {
        text: 'Kravica was historically connected to regional travel and trade routes.',
        answer: true,
      },
      {
        text: 'The waterfalls were created as an artificial tourist project in recent years.',
        answer: false,
      },
    ],
    image: assets.articleKravicaRegionalPassage,
    relatedLocationId: 'kravica-waterfalls',
  },
];

export const questionnaireQuestions: QuestionnaireQuestion[] = [
  {
    id: 'atmosphere',
    title: 'What type of atmosphere interests you the most?',
    options: [
      {text: 'Ancient spiritual places', category: 'Spiritual Bosnia'},
      {text: 'Medieval fortresses', category: 'Royal & Medieval Bosnia'},
      {text: 'Multicultural old towns', category: 'Cultural Crossroads'},
      {
        text: 'Hidden historical locations',
        category: 'Hidden Historical Routes',
      },
    ],
  },
  {
    id: 'topic',
    title: 'Which historical topic sounds most interesting?',
    options: [
      {text: 'Spiritual traditions', category: 'Spiritual Bosnia'},
      {text: 'Royal kingdoms and battles', category: 'Royal & Medieval Bosnia'},
      {
        text: 'Cultural exchange between empires',
        category: 'Cultural Crossroads',
      },
      {
        text: 'Lost stories and hidden places',
        category: 'Hidden Historical Routes',
      },
    ],
  },
  {
    id: 'experience',
    title: 'What kind of travel experience do you prefer?',
    options: [
      {text: 'Peaceful and reflective', category: 'Spiritual Bosnia'},
      {text: 'Dramatic and powerful', category: 'Royal & Medieval Bosnia'},
      {text: 'Lively and cultural', category: 'Cultural Crossroads'},
      {text: 'Mysterious and isolated', category: 'Hidden Historical Routes'},
    ],
  },
  {
    id: 'architecture',
    title: 'Which architecture style do you enjoy most?',
    options: [
      {text: 'Ottoman spiritual architecture', category: 'Spiritual Bosnia'},
      {
        text: 'Medieval defensive structures',
        category: 'Royal & Medieval Bosnia',
      },
      {text: 'Traditional old marketplaces', category: 'Cultural Crossroads'},
      {text: 'Ancient stone remains', category: 'Hidden Historical Routes'},
    ],
  },
  {
    id: 'discover',
    title: 'What would you rather discover?',
    options: [
      {text: 'Sacred historical sites', category: 'Spiritual Bosnia'},
      {text: 'Castles connected to kings', category: 'Royal & Medieval Bosnia'},
      {
        text: 'Cities shaped by multiple cultures',
        category: 'Cultural Crossroads',
      },
      {
        text: 'Forgotten places few people visit',
        category: 'Hidden Historical Routes',
      },
    ],
  },
];

export const questionnairePriority: QuestionnaireCategory[] = [
  'Cultural Crossroads',
  'Royal & Medieval Bosnia',
  'Spiritual Bosnia',
  'Hidden Historical Routes',
];

export const questionnaireRecommendations: Record<
  QuestionnaireCategory,
  string[]
> = {
  'Spiritual Bosnia': ['blagaj-tekke', 'radimlja-necropolis'],
  'Royal & Medieval Bosnia': ['jajce-fortress', 'vranduk-fortress'],
  'Cultural Crossroads': ['sarajevo-bascarsija', 'mostar-old-bridge'],
  'Hidden Historical Routes': ['pocitelj', 'travnik-fortress'],
};

export const stories: StoryItem[] = [
  {
    id: 'blue-fortress-echoes',
    title: 'Blue Fortress Echoes',
    subtitle: 'Ancient castle by water',
    image: assets.wallpaperBlueFortressEchoes,
    story:
      'Blue Fortress Echoes imagines Bosnia’s stone defenses after rain, when every wall seems to hold the memory of watchmen, river traffic, and royal messengers. The castle rises above quiet water as a reminder that geography shaped protection, trade, and power long before modern roads crossed the valleys.',
  },
  {
    id: 'midnight-sarajevo-lights',
    title: 'Midnight Sarajevo Lights',
    subtitle: 'Historic city glowing softly',
    image: assets.wallpaperMidnightSarajevoLights,
    story:
      'Midnight Sarajevo Lights follows the feeling of walking through an old city after the shops close. Lamps reflect on stone streets, and the skyline carries traces of Ottoman, Austro-Hungarian, and Balkan life layered into one place where cultures kept meeting across centuries.',
  },
  {
    id: 'mostar-moon-reflections',
    title: 'Mostar Moon Reflections',
    subtitle: 'Bridge beneath night sky',
    image: assets.wallpaperMostarMoonReflections,
    story:
      'Mostar Moon Reflections turns Stari Most into a night symbol: a bridge glowing above the Neretva River, rebuilt after loss and still joining two sides of the city. The image is about endurance, return, and the quiet strength of places that survive by being remembered.',
  },
  {
    id: 'blagaj-silent-waters',
    title: 'Blagaj Silent Waters',
    subtitle: 'Mystical springside monastery',
    image: assets.wallpaperBlagajSilentWaters,
    story:
      'Blagaj Silent Waters centers on the Buna spring and the calm discipline of the tekke beside it. The story behind the image is one of reflection: architecture pressed gently against cliff and water, suggesting a spiritual tradition built around listening as much as speaking.',
  },
  {
    id: 'royal-balkan-twilight',
    title: 'Royal Balkan Twilight',
    subtitle: 'Medieval towers at dusk',
    image: assets.wallpaperRoyalBalkanTwilight,
    story:
      'Royal Balkan Twilight looks toward the medieval kingdom of Bosnia, where fortresses guarded ridges, rivers, and royal towns. At dusk, the towers feel less like ruins and more like witnesses, still marking the memory of early statehood and defensive imagination.',
  },
  {
    id: 'forgotten-adriatic-passage',
    title: 'Forgotten Adriatic Passage',
    subtitle: 'Quiet waterfront historical route',
    image: assets.wallpaperForgottenAdriaticPassage,
    story:
      'Forgotten Adriatic Passage follows the old movement between inland Bosnia and the Adriatic world. It is a travel-route story: merchants, pilgrims, and families moving through river valleys, resting near water, and leaving behind a quieter history than monuments usually tell.',
  },
];
