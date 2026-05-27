export type Project = {
  id: string
  title: string
  category: 'ai' | 'data' | 'iot' | 'mobile' | 'sap'
  categoryLabel: string
  description: string
  longDescription?: string
  tags: string[]
  highlightTags?: string[]
  metrics?: { value: string; label: string }[]
  github?: string
  demo?: string
  date: string
  context: string
  featured?: boolean
  mediaType?: 'image' | 'video'
  mediaUrls?: string[]
}

export const projects: Project[] = [
  {
    id: 'hyperion-agent',
    title: 'Agent IA Hyperion',
    category: 'ai',
    categoryLabel: 'Agentic AI · Big Data',
    featured: true,
    description:
      "Agent conversationnel IA on-premise permettant aux équipes de contrôle de gestion d'inwi d'interroger les KPIs télécom Hyperion en langage naturel, générer du SQL Oracle et obtenir des réponses sourcées via RAG hybride (BM25 + ChromaDB + RRF).",
    longDescription:
      "L'Agent Intelligent Hyperion est mon projet de fin d'études réalisé chez inwi, troisième opérateur télécom du Maroc, dans le cadre de mon cursus d'ingénieur en Big Data & Intelligence Artificielle à l'ESIN, Université Internationale de Rabat. Le problème central : la Direction du Contrôle de Gestion travaille avec des dizaines de KPIs critiques (parc client, ARPU, churn, CA, trafic voix/data, interconnexion, B2C/B2B) stockés dans Hyperion sur Oracle Data Warehouse. Pour obtenir une information, un analyste devait connaître l'identifiant exact du KPI, maîtriser SQL Oracle et retrouver les bonnes tables parmi plus de 200 sources — une question simple pouvait prendre plusieurs heures, voire plusieurs jours.\n\nJ'ai conçu un agent conversationnel capable de comprendre une question métier en langage naturel et de retourner une réponse structurée, sourcée et exploitable. L'utilisateur peut demander \"Quel est l'ARPU de mars 2025 ?\", \"Génère-moi la requête SQL pour le CA mensuel B2C\" ou même \"شنو هو ARPU ؟\" — l'agent analyse l'intention, recherche le contexte métier pertinent, identifie les règles de calcul, retrouve les tables SQL associées, puis génère une réponse claire avec les sources utilisées et un score de confiance.\n\nL'architecture est 100% locale et open source pour respecter la confidentialité des données internes d'inwi. Le cœur de l'orchestration est LangGraph, qui modélise l'agent sous forme de graphe d'état avec classification d'intention, routage conditionnel, récupération documentaire et génération de réponse. Le modèle de langage est Qwen2.5:14B via Ollama, exécuté localement. La recherche documentaire repose sur un RAG hybride combinant recherche dense (ChromaDB + embeddings all-MiniLM-L6-v2), recherche lexicale BM25 et fusion RRF — essentiel car un LLM généraliste ne connaît pas CHURN_M1, ARPU1 ou TAG_PARC_CLIENT_MONTHLY. L'agent expose une API FastAPI OpenAI-compatible avec streaming SSE, l'interface est Open WebUI, et l'observabilité est assurée par Langfuse (tracing, feedback, LLM-as-a-Judge).\n\nJ'ai développé l'ensemble de l'architecture de bout en bout : le graphe agentique LangGraph avec AgentState et nœuds spécialisés, le pipeline RAG hybride Python (BM25 + vectoriel + RRF), le pipeline d'ingestion depuis PDF/DOCX/XLSX, et l'API FastAPI avec commandes spéciales (/reset, /bon, /mauvais). La base finale contient 845 documents indexés couvrant règles de gestion KPI, templates SQL Oracle, extraits de vues et une couche sémantique JSON. Le système atteint 90% de précision sur un benchmark de 30 questions métier couvrant 8 types d'intentions, avec un temps médian de 22 secondes et 3 langues supportées (FR, AR, EN).\n\nLa prochaine évolution consiste à connecter l'agent directement à la base Oracle Hyperion via cx_Oracle avec gestion des droits par profil et authentification LDAP, pour passer d'un assistant qui explique à un assistant qui interroge les données en temps réel. Un passage vers un agent Plan-and-Solve permettrait de traiter des demandes analytiques complexes multi-étapes, et les interactions annotées dans Langfuse pourraient alimenter un LoRA sur Qwen pour spécialiser davantage le modèle sur le vocabulaire Hyperion.",
    tags: ['FastAPI', 'Langfuse', 'Open WebUI', 'Ollama', 'Python', 'BM25', 'RAG Hybride', 'Oracle SQL', 'Docker'],
    highlightTags: ['LangGraph', 'ChromaDB', 'Qwen2.5:14b'],
    metrics: [
      { value: '845', label: 'documents indexés' },
      { value: '90%', label: 'précision benchmark' },
      { value: '3', label: 'langues supportées' },
      { value: '100%', label: 'on-premise' },
    ],
    date: '2025',
    context: 'PFE · inwi × UIR',
    mediaType: 'video',
    mediaUrls: ['/videos/demoagent.mp4'],
  },
  {
    id: 'hyperion-n8n',
    title: 'Hyperion Agent — n8n POC',
    category: 'ai',
    categoryLabel: 'Agentic AI · Orchestration',
    description:
      "Assistant IA télécom basé sur une architecture RAG orchestrée avec n8n. Répond en langage naturel à des questions sur les KPIs Hyperion, génère du SQL métier et effectue des recherches sémantiques via Qdrant et Ollama Embeddings.",
    longDescription:
      "J'ai conçu et développé un assistant IA spécialisé dans l'analyse des données métier télécom, basé sur une architecture RAG orchestrée avec n8n. L'objectif : permettre à un utilisateur métier de poser des questions en langage naturel sur des données Hyperion et d'obtenir des réponses contextualisées à partir d'une base documentaire contenant KPIs télécom, règles métier, axes d'analyse, dimensions de segmentation et templates SQL.\n\nLe workflow n8n commence par un Chat Trigger qui reçoit la question utilisateur, suivi d'un nœud Edit Fields qui structure les données. Le nœud central est l'AI Agent, qui orchestre toute la logique : il reçoit la question, utilise la Simple Memory pour conserver le contexte de session, appelle le modèle Groq Chat Model pour le raisonnement, et interroge Qdrant Vector Store comme outil de retrieval sémantique. Les Ollama Embeddings transforment les documents télécom en vecteurs exploitables par Qdrant.\n\nL'assistant répond à des questions métier sur les KPIs d'interconnexion, les revenus opérateurs, les segments clients et les axes temporels. Il intègre aussi une génération automatique de SQL : à partir d'une demande en langage naturel comme \"Génère le SQL du parc actif B2B\", il produit une requête complète avec jointures, filtres, paramètres dynamiques et logique métier. La recherche sémantique par embeddings permet de retrouver les bonnes informations même si l'utilisateur ne formule pas exactement les mêmes mots que les documents.\n\nCe travail démontre une maîtrise avancée de n8n dans un contexte IA : n8n ne sert pas à automatiser des tâches simples, mais joue le rôle d'orchestrateur IA complet — connexion d'un agent conversationnel, d'un LLM, d'une mémoire, d'une base vectorielle et d'un système d'embeddings dans un seul workflow visuel extensible.",
    tags: ['RAG', 'Ollama Embeddings', 'AI Agent', 'Prompt Engineering', 'Génération SQL', 'Recherche sémantique'],
    highlightTags: ['n8n', 'Qdrant', 'Groq'],
    date: '2025',
    context: 'inwi × UIR',
    mediaType: 'image',
    mediaUrls: [
      '/images/n8n.jpeg',
      '/images/n8nn.jpeg',
      '/images/n8n1.jpeg',
      '/images/n8n2.jpeg',
      '/images/n8n3.jpeg',
      '/images/n8n4.jpeg',
    ],
  },
  {
    id: 'sap-chatbots',
    title: 'SAP Fiori AI Chatbots',
    category: 'sap',
    categoryLabel: 'SAP · IA · LLM',
    description:
      'Application SAP Fiori intégrant deux chatbots LLM : un chatbot médical connecté à une base de connaissances et un assistant pour le portail employé. Front-end SAP UI5, backend SAP RAP et APIs REST.',
    longDescription:
      "J'ai développé un POC basé sur l'intégration et la comparaison de deux approches d'intelligence artificielle générative utilisant des Large Language Models, dans le cadre de la gestion SAP d'un hôpital. L'objectif était d'évaluer les différences de performance, de pertinence et de qualité des réponses entre un modèle LLM personnalisé par fine-tuning et un second modèle exploité via une API externe, le tout à travers une interface utilisateur développée avec SAP Fiori.\n\nJ'ai travaillé sur la préparation et l'expérimentation d'un modèle LLM dans Google Colab, en réalisant des phases de fine-tuning afin d'adapter le modèle à un contexte médical spécifique. En parallèle, j'ai intégré un second LLM via API dans une interface SAP Fiori permettant à l'utilisateur de saisir une requête et d'obtenir les réponses des deux modèles côte à côte pour les comparer de manière claire et structurée.\n\nLa démonstration permet d'analyser les différences de précision, de cohérence, de style et d'adaptation au contexte entre une approche personnalisée par fine-tuning et une approche basée sur une API LLM prête à l'emploi — mettant en évidence les avantages et limites de chacune.",
    tags: ['SAP Fiori', 'SAPUI5', 'Fine-tuning LLM', 'API LLM', 'Google Colab', 'Python', 'REST API', 'Prompt Engineering'],
    date: '2025',
    context: 'Inetum Maroc',
    mediaType: 'image',
    mediaUrls: ['/images/interffiori.png', '/images/interfcolab.png'],
  },
  {
    id: 'dremio-pipeline',
    title: 'Superstore Analytics & Predictive Intelligence',
    category: 'data',
    categoryLabel: 'Big Data · Data Engineering · BI',
    description:
      'Plateforme analytique complète autour du dataset Superstore : vues SQL métier sur Dremio, prédiction des ventes avec XGBoost, dashboards Power BI et recommandation produit par co-occurrences.',
    longDescription:
      "Ce projet consiste en la conception d'une plateforme analytique moderne autour du dataset Superstore, reproduisant une architecture proche d'un environnement Data Engineering et Business Intelligence en entreprise. L'objectif n'était pas seulement de créer un dashboard, mais de construire une chaîne complète allant de l'ingestion et la préparation des données jusqu'à l'analyse avancée, la prédiction des ventes et la recommandation produit — avec une logique orientée data-driven business : identifier où l'entreprise perd de l'argent, quels produits détruisent la marge, quels clients risquent de devenir inactifs et comment anticiper les ventes futures.\n\nDremio joue le rôle de moteur central de virtualisation. À partir du dataset Superstore, nous avons créé une couche de vues SQL métier structurée : v_discount_profit_curve (impact des remises sur la rentabilité), v_doom_products_high_sales_negative_profit (produits qui vendent beaucoup mais détruisent la marge), v_hidden_gems_low_sales_high_margin (produits à faible volume mais forte rentabilité), v_customer_rfm (segmentation RFM), v_churn_risk_customers (clients inactifs ou à risque), v_loss_drivers_by_subcategory et v_top_states_sales. Ces vues transforment les données brutes en datasets métier directement exploitables.\n\nLa dimension prédictive est assurée avec Python et XGBoostRegressor. Après extraction depuis Dremio, nous avons réalisé un feature engineering adapté aux séries temporelles : variables de retard, moyennes mobiles, écarts-types glissants et variables temporelles cycliques. L'erreur MAE est passée d'environ 9 000 à environ 6 000 après optimisation, ce qui démontre l'impact concret de la préparation des données sur la performance du modèle. Le projet inclut également un système de recommandation produit basé sur les co-occurrences d'achats, ouvrant la voie à des stratégies de cross-selling.\n\nLes dashboards Power BI affichent les KPIs clés : 5 000+ commandes, ≈ 2,30M de ventes, remise moyenne de 0,16, ≈ 286K de profit, répartition géographique aux États-Unis, saisonnalité mensuelle, segmentation client et produits déficitaires. Le projet relie directement technologie et décisions business : limiter les remises > 20%, renégocier les sous-catégories déficitaires, réactiver les clients inactifs et anticiper les pics saisonniers pour optimiser les stocks.",
    tags: ['Python', 'XGBoost', 'Power BI', 'Pandas', 'Feature Engineering', 'RFM Analysis', 'Churn Risk', 'Recommandation'],
    highlightTags: ['Dremio', 'SQL', 'Data Engineering'],
    metrics: [
      { value: '5 000+', label: 'commandes analysées' },
      { value: '8', label: 'vues SQL métier' },
      { value: '~33%', label: 'réduction MAE XGBoost' },
      { value: '2,30M', label: 'ventes analysées ($)' },
    ],
    date: '2024',
    context: 'UIR',
    mediaType: 'image',
    mediaUrls: [
      '/images/dremio.jpeg',
      '/images/dremio1.jpeg',
      '/images/dremio2.jpeg',
      '/images/dremio4.jpeg',
      '/images/dremio5.jpeg',
      '/images/dremio6.jpeg',
    ],
  },
  {
    id: 'voltrover',
    title: 'VoltRover',
    category: 'mobile',
    categoryLabel: 'Mobile · Cloud · IA',
    description:
      "Solution mobile de recharge pour véhicules électriques combinant unités mobiles, stations d'échange de batteries, géolocalisation temps réel et assistant IA. Développé en hackathon avec vision business complète.",
    longDescription:
      "Volt Rover est un projet développé dans le cadre d'un hackathon pour répondre au manque d'infrastructures de recharge pour véhicules électriques, notamment dans les zones mal couvertes. L'idée centrale : permettre à un conducteur de demander une unité mobile de recharge à sa position, de localiser la station d'échange de batteries la plus proche, ou d'être accompagné en urgence par un mini assistant IA intégré — réduisant ainsi la range anxiety de manière concrète.\n\nLe projet a été construit comme une vraie proposition de startup technologique : analyse du problème, proposition de valeur, parcours utilisateur, estimation des charges et budget. Un Excel de gestion structurait le planning, les ressources, les coûts estimés (≈ 402 600 DA) et les responsabilités par profil (chef de projet, frontend, backend, UX/UI, data analyst, QA). L'objectif était de défendre une idée crédible devant un jury, des partenaires ou de potentiels investisseurs.\n\nVolt Rover répond à trois grandes douleurs du marché : stations trop éloignées, bornes indisponibles et absence de solution d'urgence rapide. Le modèle hybride combine recharge mobile, stations d'échange de batteries, géolocalisation temps réel et chatbot IA — transformant une situation critique en expérience simple et guidée. Le modèle économique repose sur des frais d'intervention, un abonnement premium et des partenariats avec opérateurs de recharge, assurances et services automobiles.",
    tags: ['Mobile', 'UX/UI', 'Géolocalisation', 'Gemini API', 'OpenChargeMap', 'Gestion de projet', 'Chatbot IA', 'Business pitch'],
    date: '2024',
    context: 'UIR · Hackathon',
    mediaType: 'image',
    mediaUrls: [
      '/images/WhatsApp%20Image%202026-05-26%20at%2016.33.55.jpeg',
      '/images/WhatsApp%20Image%202026-05-26%20at%2016.33.55%20(1).jpeg',
      '/images/WhatsApp%20Image%202026-05-26%20at%2016.33.55%20(2).jpeg',
      '/images/WhatsApp%20Image%202026-05-26%20at%2016.33.55%20(3).jpeg',
      '/images/WhatsApp%20Image%202026-05-26%20at%2016.33.55%20(4).jpeg',
      '/images/WhatsApp%20Image%202026-05-26%20at%2016.33.55%20(5).jpeg',
      '/images/WhatsApp%20Image%202026-05-26%20at%2016.33.55%20(6).jpeg',
      '/images/WhatsApp%20Image%202026-05-26%20at%2016.33.56.jpeg',
    ],
  },
  {
    id: 'iot-access',
    title: 'IoT Smart Access',
    category: 'iot',
    categoryLabel: 'IoT · Embarqué · Cloud',
    description:
      "Système de contrôle d'accès RFID avec capteurs et buzzer. Connexion cloud et tableau de bord Node-RED pour la gestion des accès en temps réel.",
    longDescription:
      "J'ai conçu et implémenté un système IoT de contrôle d'accès basé sur la technologie RFID, destiné à sécuriser l'entrée d'une salle de classe, d'un laboratoire ou d'un espace réservé. Le système permet à un utilisateur de scanner une carte RFID, puis vérifie automatiquement si son UID est autorisé — l'accès est accordé ou refusé avec un retour visuel et sonore en temps réel.\n\nLe projet combine une partie embarquée avec Arduino Uno, un lecteur RFID RC522, un écran LCD I2C 16x2, des LEDs, un buzzer, ainsi qu'une interface de supervision réalisée avec Node-RED. Les données envoyées par l'Arduino sont transmises au format JSON via liaison série, puis affichées sur un dashboard en temps réel avec l'UID scanné, le statut d'accès et l'historique horodaté des passages.\n\nLorsqu'un utilisateur présente une carte RFID devant le lecteur, le système lit instantanément son identifiant unique. Si la carte est reconnue, la LED verte s'allume, l'écran LCD affiche \"Access Granted\", et l'événement apparaît sur le dashboard Node-RED avec l'UID et l'heure exacte du scan. Si la carte n'est pas autorisée, la LED rouge s'allume, l'écran affiche \"Access Denied\", et la tentative est enregistrée dans l'historique.",
    tags: ['Arduino Uno', 'RFID RC522', 'Node-RED', 'C/C++', 'I2C', 'JSON', 'IoT'],
    date: '2024',
    context: 'UIR',
    mediaType: 'video',
    mediaUrls: ['/videos/iotpr.mp4', '/videos/iotpr2.mp4'],
  },
  {
    id: 'medical-chatbot',
    title: 'Medical Chatbot',
    category: 'ai',
    categoryLabel: 'IA · LLM · Santé',
    description:
      'Assistant santé intelligent basé sur des LLM et Gemini API, capable de traiter des requêtes médicales complexes via IA conversationnelle.',
    tags: ['LLM', 'Gemini API', 'Python', 'Chatbot'],
    date: '2024',
    context: 'UIR',
  },
]

export const categories = [
  { key: 'all', label: 'Tous' },
  { key: 'ai', label: 'Agentic AI' },
  { key: 'data', label: 'Big Data' },
  { key: 'iot', label: 'IoT' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'sap', label: 'SAP' },
]
