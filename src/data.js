export const profile = {
  name: 'Djebbar Babouri',
  email: 'djebbarbabouri@gmail.com',
  photo: '/photo.jpg', 
  cv: { fr: '/cv_djebbar_babouri.pdf', en: '/cv_djebbar_babouri.pdf' }, // PDF dans /public
  github: 'https://github.com/djebbarBABOURI',
  linkedin: 'https://linkedin.com/in/djebbar-babouri-567847283',
  available: true,
}

const L = (fr, en) => ({ fr, en })

export const skills = [
  {
    title: L('Data Science & Machine Learning', 'Data Science & Machine Learning'),
    items: ['NumPy', 'Pandas', 'Scikit-learn', 'Preprocessing', L('Classification', 'Classification'), L('Régression', 'Regression'), 'Clustering', L('Règles d’association', 'Association rules'), L('Séries temporelles', 'Time series'), L('Évaluation de modèles', 'Model evaluation')]
  },
  {
    title: 'Deep Learning',
    items: ['PyTorch', 'Keras', L('Réseaux de neurones', 'Neural networks'), 'CNN', L('Entraînement & évaluation', 'Training & evaluation')]
  },
  {
    title: L('IA générative & LLM', 'Generative AI & LLMs'),
    items: ['LLM APIs', 'Ollama', 'RAG', 'Embeddings', L('Recherche sémantique', 'Semantic search'), 'LangChain', 'MCP', 'Pinecone']
  },
  {
    title: L('Langages & bases de données', 'Languages & databases'),
    items: ['Python', 'Java', 'C', 'PHP', 'JavaScript', 'TypeScript', 'SQL', 'PostgreSQL', 'MySQL', 'Oracle', 'MongoDB', 'SQLite']
  },
  {
    title: L('Développement Web & API', 'Web development & APIs'),
    items: ['React.js', 'Next.js', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Node.js', 'Express.js', 'FastAPI', 'Django', 'Spring Boot', 'API REST', 'WebSockets']
  },
  {
    title: L('Backend & gestion des données', 'Backend & data management'),
    items: ['SQLAlchemy', 'Alembic', 'ORM', 'JWT', L('Authentification', 'Authentication')]
  },
  {
    title: L('Visualisation & outils', 'Visualization & tools'),
    items: ['Matplotlib', 'Seaborn', 'Power BI', 'Git', 'GitHub', 'GitLab', 'Postman', 'Docker', 'JUnit', 'CI/CD', 'Agile / Scrum']
  },
];

export const experience = [
  {
    doc: '', title: L('Stagiaire chercheur en Intelligence Artificielle', 'AI research intern'), place: L('CRIL – Centre de Recherche en Informatique de Lens', 'CRIL – Lens Computer Science Research Centre'), period: L('Mars – juin 2026', 'Mar – Jun 2026'),
    bullets: {
      fr: ['Étude de l’incertitude linguistique des LLMs et de leur capacité à exprimer leur niveau de confiance, sur des corpus français et anglais.', 'Comparaison de quatre LLMs open-source (LLaMA 3.1 8B, Mistral 7B, Gemma 3 4B, Granite 4 Tiny) avec plusieurs métriques d’incertitude et de calibration, et analyse de la robustesse aux reformulations et selon la langue.', 'Mise en œuvre de méthodes de calibration : baisse de l’ECE de 27 % à 81 % et du Brier Score jusqu’à 49,2 %.'],
      en: ['Studied linguistic uncertainty in LLMs and their ability to express confidence, on French and English corpora.', 'Compared four open-source LLMs (LLaMA 3.1 8B, Mistral 7B, Gemma 3 4B, Granite 4 Tiny) with several uncertainty and calibration metrics, and analysed robustness to rephrasing and across languages.', 'Implemented calibration methods: ECE reduced by 27% to 81% and Brier Score by up to 49.2%.']
    }
  },
  {
    doc: '/attestations/att_stage_fullstack_web.pdf', title: L('Stagiaire développeur web full stack (à distance)', 'Full stack web developer intern (remote)'), place: 'BIGNOVA · Béjaïa, Algérie', period: L('Février – août 2025', 'Feb – Aug 2025'),
    bullets: {
      fr: ['Développement full stack avec React.js, Next.js, Node.js, Express.js et FastAPI, et conception d’API RESTful pour des données métier.', 'Maintenance de modules en production et correction de 100 % des bugs signalés, en équipe Agile avec Git, GitHub et revues de code.'],
      en: ['Full stack development with React.js, Next.js, Node.js, Express.js and FastAPI, and design of RESTful APIs for business data.', 'Maintained production modules and fixed 100% of reported bugs, in an Agile team using Git, GitHub and code reviews.']
    }
  },
  {
    doc: '/attestations/Att_stage_fin_etudes.pdf', title: L('Stagiaire développeur web full stack (stage de Master)', 'Full stack web developer intern (Master’s)'), place: 'ESTIN · Béjaïa, Algérie', period: L('Janvier – juin 2023', 'Jan – Jun 2023'),
    bullets: {
      fr: ['Développement d’un module back-end avec Django (base de données, vues, utilisateurs) et d’interfaces front-end responsives en HTML5, CSS3, JavaScript et Bootstrap, intégrés à l’architecture existante.'],
      en: ['Built a Django back-end module (database, views, users) and responsive front-end interfaces in HTML5, CSS3, JavaScript and Bootstrap, integrated into the existing architecture.']
    }
  },
]

export const education = [
  { title: L('Master 2 Informatique (Intelligence Artificielle)', 'Master’s 2 Computer Science (Artificial Intelligence)'), place: 'Université d’Artois, Lens', period: L('Sept. 2026 – juin 2027', 'Sep 2026 – Jun 2027'), image: '/formations/artois.jpg', doc: '/attestations/master-2-artois.pdf' },
  { title: L('Master 1 Informatique (tronc commun)', 'Master’s 1 Computer Science (core)'), place: 'Université d’Artois, Lens', period: L('Sept. 2025 – juin 2026', 'Sep 2025 – Jun 2026'), image: '/formations/artois.jpg', doc: '/attestations/master-1-artois.pdf' },
  { title: L('Master Génie Logiciel', 'Master’s in Software Engineering'), place: 'Université Abderrahmane Mira, Béjaïa', period: L('Sept. 2021 – juin 2023', 'Sep 2021 – Jun 2023'), image: '/formations/univ-bejaia.jpg', doc: '/attestations/master-genie-logiciel.pdf' },
  { title: L('Licence Informatique (Systèmes Informatiques)', 'Bachelor’s in Computer Science (Computer Systems)'), place: 'Université Abderrahmane Mira, Béjaïa', period: L('Sept. 2018 – juin 2021', 'Sep 2018 – Jun 2021'), image: '/formations/univ-bejaia.jpg', doc: '/attestations/licence-informatique.pdf' },
]

export const projects = [
  {
    name: L('ArtisPro | Plateforme de mise en relation entre clients et artisans', 'ArtisPro | Client and artisan marketplace'),
    image: '/projets-gifs/artispro.png',
    tags: [
      'FastAPI', 'Python', 'React', 'Vite', 'Tailwind CSS', 'PostgreSQL',
      'SQLAlchemy', 'Alembic', 'WebSockets', 'scikit-learn', 'RAG', 'MCP', 'Ollama'
    ],
    period: L('2025 – 2026', '2025 – 2026'),
    context: L('Projet personnel', 'Personal project'),
    desc: {
      fr: [
        'Développement d’une plateforme full-stack mettant en relation des clients et des artisans. Gestion des comptes avec validation administrative, recherche multicritère d’artisans, demandes de travaux, devis, rendez-vous, avis et messagerie en temps réel. Tableau de bord, calendrier, notifications persistantes et gestion des profils.',
        'Intégration d’un diagnostic automatique avec scikit-learn (TF-IDF et régression logistique) pour identifier le métier et l’urgence d’une panne. Évaluation sur plus de 1 400 descriptions avec validation croisée groupée en 5 plis : 93 % de F1-score macro pour les métiers et 98 % pour l’urgence.',
        'Développement d’un assistant conversationnel agentique avec Ollama (Qwen3 8B) et Model Context Protocol (MCP) : un serveur MCP expose des outils de diagnostic, de recherche d’artisans et de gestion des demandes, orchestrés par le backend FastAPI.',
        'Ajout d’une aide documentaire RAG avec recherche hybride (embeddings bge-m3 et TF-IDF) et réponses citant leurs sources. Interface en français, arabe et anglais, avec prise en charge du RTL et des thèmes clair et sombre.'
      ],
      en: [
        'Developed a full-stack marketplace connecting clients with local artisans. Features include account approval by an administrator, multi-criteria artisan search, service requests, quotes, appointments, reviews and real-time messaging, plus dashboards, a calendar, persistent notifications and profile management.',
        'Integrated automatic troubleshooting with scikit-learn (TF-IDF and logistic regression) to identify the trade and urgency of a problem. Evaluated on over 1,400 descriptions with grouped 5-fold cross-validation: 93% macro F1-score for trades and 98% for urgency.',
        'Built an agentic conversational assistant using Ollama (Qwen3 8B) and the Model Context Protocol (MCP): an MCP server exposes troubleshooting, artisan search and request management tools, orchestrated by the FastAPI backend.',
        'Added a RAG-based help page with hybrid search (bge-m3 embeddings and TF-IDF) and source-cited answers. Interface available in French, Arabic and English, with RTL support and light and dark themes.'
      ]
    },
    repo: 'https://github.com/djebbarBABOURI/artisPro.git',
    demo: '/projets-gifs/artispro_demo_web.mp4',
    visit: ''
  },{
    name: L('Assistant de recherche d’images piloté par LLM', 'LLM-driven image search assistant'), image: '/projects/image-search.png', tags: ['PyTorch', 'MCP', 'Ollama', 'FastAPI'], period: L('Automne 2026', 'Fall 2026'),
    image: '/projets-gifs/oxford_pets.png',
    context: L('Projet de groupe en Deep Learning, Master 2 IA, Université d’Artois', 'Group Deep Learning project, Master’s 2 AI, Université d’Artois'),
    desc: {
      fr: ['Assistant en langage naturel utilisant plusieurs outils MCP pour explorer 7 400 images de 37 races d’animaux (Oxford-IIIT Pets). Développement personnel du serveur et du client MCP, de l’interface web, de l’intégration d’Ollama et de la recherche d’images similaires par CNN.', 'Fine-tuning d’un CNN pré-entraîné : 89,2 % d’accuracy top-1 et 99,0 % top-5, contre 70,9 % et 92,8 % en entraînement from scratch (5 seeds, 100 époques).'],
      en: ['Natural-language assistant using several MCP tools to explore 7,400 images of 37 pet breeds (Oxford-IIIT Pets). Personally built the MCP server and client, the web interface, the Ollama integration and CNN-based similar-image search.', 'Fine-tuned a pre-trained CNN: 89.2% top-1 and 99.0% top-5 accuracy, versus 70.9% and 92.8% when trained from scratch (5 seeds, 100 epochs).']
    },
    repo: 'https://github.com/djebbarBABOURI/Image-Search-Assistant/',
    demo: '/projets-gifs/oxford_pets_demo.gif',
    visit: ''
  },

  {
    name: L('Assistant de questions-réponses sur PDF', 'PDF question-answering assistant'), image: '/projects/pdf-qa.png', tags: ['RAG', 'React', 'Node.js', 'LangChain', 'Ollama', 'Pinecone', 'MongoDB'], period: L('Automne 2026', 'Fall 2026'),
    image: '/projets-gifs/agentic_rag.png',
    context: L('Projet personnel', 'Personal project'),
    desc: {
      fr: ['Assistant permettant d’interroger des PDF en langage naturel et d’obtenir des réponses accompagnées des pages sources, utilisé pour mes cours et la lecture d’articles scientifiques.', 'Architecture RAG : indexation des extraits dans Pinecone, génération par un LLM local via Ollama, conversations stockées dans MongoDB.'],
      en: ['Assistant to query PDFs in natural language and get answers with their source pages, used for my courses and for reading research papers.', 'RAG architecture: excerpts indexed in Pinecone, answers generated by a local LLM via Ollama, conversations stored in MongoDB.']
    },
    repo: 'https://github.com/djebbarBABOURI/agentic-rag-pdf',
    demo: '/projets-gifs/agentic_rag_demo.gif',
    visit: 'https://agentic-rag-pdf.vercel.app/'
  },

  {
    name: L('QuizNet | Application de quiz multijoueur', 'QuizNet | Multiplayer quiz application'),
    image: '/projets-gifs/quiznet.png',
    tags: ['TCP/UDP', 'C', 'Python', 'SQLite', 'Pthreads'],
    period: L('Automne 2026', 'Fall 2026'),
    context: L('Projet en réseaux, Master 1 Informatique', 'Computer Networks project, Master’s 1 Computer Science'),
    desc: {
      fr: [
        'Application client/serveur de quiz multijoueur permettant à plusieurs joueurs de participer à des sessions de quiz. Développement du serveur en C et du client en Python, avec une interface graphique Tkinter.',
        'Mise en œuvre de communications TCP pour les échanges client-serveur, d’un mécanisme de découverte automatique des serveurs par UDP, d’une base SQLite et de la concurrence avec Pthreads.'
      ],
      en: [
        'Client-server multiplayer quiz application allowing several players to participate in quiz sessions. Developed the server in C and the client in Python, with a Tkinter graphical interface.',
        'Implemented TCP communication for client-server exchanges, automatic server discovery through UDP, an SQLite database and concurrent client handling with Pthreads.'
      ]
    },
    repo: 'https://github.com/djebbarBABOURI/projet-reseau-m1-informatique-quiznet.git',
    demo: '/projets-gifs/quiznet_demo.gif',
    visit: ''
  },
  {
    name: L('Application de gestion des dépenses personnelles', 'Personal expense tracker'),
    image: '/projets-gifs/rylize.png',
    tags: ['scikit-learn', 'React', 'Node.js', 'Express', 'MongoDB', 'Python', 'FastAPI', 'Docker', 'GitHub Actions'],
    period: L('Automne 2026', 'Fall 2026'),
    context: L('Projet personnel', 'Personal project'),
    desc: {
      fr: [
        'Application full-stack de gestion des dépenses permettant d’enregistrer et de catégoriser les transactions, de suivre les budgets mensuels et de recevoir des alertes. Statistiques et projections calculées à l’aide de pipelines d’agrégation MongoDB.',
        'Développement d’un microservice de machine learning (Python, scikit-learn) pour suggérer automatiquement des catégories à partir des descriptions (88,6 % de précision top-3), prévoir les dépenses mensuelles et détecter les transactions inhabituelles. API sécurisée par JWT, recherche, filtres, pagination, export CSV et déploiement Docker.',
        '78 tests automatisés et intégration continue avec GitHub Actions.'
      ],
      en: [
        'Full-stack expense management application to record and categorise transactions, track monthly budgets and receive alerts. Statistics and spending projections computed using MongoDB aggregation pipelines.',
        'Built a machine-learning microservice (Python, scikit-learn) to automatically suggest expense categories from descriptions (88.6% top-3 accuracy), forecast monthly spending and detect unusual transactions. JWT authentication, server-side search, filtering, pagination, CSV export and Docker setup.',
        '78 automated tests and continuous integration with GitHub Actions.'
      ]
    },
    repo: 'https://github.com/djebbarBABOURI/projet-Rylize.git',
    demo: '/projets-gifs/rylize_demo.gif',
    visit: 'https://projet-rylize.vercel.app/'
  },
    {
    name: L('Domino en ligne avec adversaire IA', 'Online dominoes with an AI opponent'),
    image: '/projets-gifs/domino.png',
    tags: [  'WebSockets', 'A*', 'Minimax', 'JavaScript', 'Node.js', 'Redis'],
    period: L('Automne 2026', 'Fall 2026'),
    context: L('Projet personnel', 'Personal project'),
    desc: {
      fr: [
        'Un jeu de domino jouable dans le navigateur, contre l’ordinateur ou avec un ami grâce à un simple lien d’invitation. Entre amis, chacun peut demander un coup de pouce à l’IA : elle estime ses chances de gagner la manche et lui suggère un coup, sans jamais regarder la main de l’autre.',
        'C’est aussi mon terrain d’essai pour les algorithmes de recherche : sur 20 mains de 8 tuiles, A* trouve le même coût optimal que la recherche à coût uniforme en développant environ 5 fois moins d’états. L’adversaire s’appuie sur l’élagage alpha-bêta et imagine plusieurs mains possibles, puisqu’il ne voit pas les vôtres.'
      ],
      en: [
        'A dominoes game you can play in the browser, against the computer or with a friend through a simple invite link. In friend games, either player can ask the AI for a hand: it estimates their chances of winning the round and suggests a move, without ever peeking at the other hand.',
        'It is also my playground for search algorithms: on 20 hands of 8 tiles, A* reaches the same optimal cost as uniform-cost search while expanding about 5 times fewer states. The opponent uses alpha-beta pruning and imagines several possible hands, since it cannot see yours.'
      ]
    },
    repo: 'https://github.com/djebbarBABOURI/domino',
    demo: '/projets-gifs/domino_demo.gif',
    visit: 'https://domino-git-main-djebbar.vercel.app/'
  },
  {
    name: L('Telco Customer Churn | prédiction et rétention des clients', 'Telco Customer Churn | prediction and retention'),
    image: '/projets-gifs/telco_churn.png',
    tags: [ 'scikit-learn', 'Python', 'SHAP', 'FastAPI', 'Streamlit', 'pandas', 'mlxtend', 'pytest', 'GitHub Actions'],
    period: L('Hiver 2026', 'Winter 2026'),
    context: L('Projet personnel', 'Personal project'),
    desc: {
      fr: [
        'Quels clients télécom risquent de résilier, et lesquels contacter en priorité avec un budget limité ? Pipeline complet sur le jeu public IBM Telco (7 043 clients) : analyse exploratoire, classification, régression, clustering, règles Apriori et détection d’anomalies.',
        'Gradient Boosting : AUC de 0,846 sur le jeu de test. En abaissant le seuil de décision de 0,50 à 0,14, le rappel atteint 90 % (précision : 44 %) et le coût simulé baisse d’environ 39 % (hypothèses : 500 par faux négatif, 100 par faux positif).',
        'Prédictions expliquées avec SHAP et servies par une API FastAPI, reliée à un tableau de bord Streamlit.'
      ],
      en: [
        'Which telecom customers are likely to leave, and whom to contact first on a limited budget? End-to-end pipeline on the public IBM Telco dataset (7,043 customers): exploratory analysis, classification, regression, clustering, Apriori rules and anomaly detection.',
        'Gradient Boosting reaches 0.846 AUC on the test set. Lowering the decision threshold from 0.50 to 0.14 brings recall to 90% (precision: 44%) and cuts the simulated cost by about 39% (assumptions: 500 per false negative, 100 per false positive).',
        'Predictions are explained with SHAP and served by a FastAPI API connected to a Streamlit dashboard.'
      ]
    },
    repo: 'https://github.com/djebbarBABOURI/telco-customer-churn',
    demo: '/projets-gifs/telco_churn_demo.gif',
    visit: ''
  },
  
]
export const certifications = [
  {
    name: L('Développement Full Stack Web', 'Full Stack Web Development'),
    org: 'BIGNOVA, Béjaïa · 2024',
    topics: 'React.js, Node.js, Express.js, Redux, MongoDB, PostgreSQL, Git/GitHub',
    doc: '/attestations/att_formation_fullstack_web.pdf'
  },
  {
    name: L('Développeur Web Java EE', 'Java EE Web Developer'),
    org: 'Institut Amis de JAVA (ATS), Béjaïa · 2024',
    topics: 'Java EE, Servlets, JSP, JSTL, Spring Boot, Thymeleaf, MySQL, MVC',
    doc: '/attestations/att_jee.pdf'
  },
  {
    name: L('Développeur Python', 'Python Developer'),
    org: 'Institut Amis de JAVA (ATS), Béjaïa · 2024',
    topics: L(
      'Syntaxe et fondamentaux Python, programmation orientée objet, applications de bureau, Django, MySQL',
      'Python syntax and fundamentals, object-oriented programming, desktop applications, Django, MySQL'
    ),
    doc: '/attestations/att_dev_python.pdf'
  },
  {
    name: L('Administrateur Java', 'Java Administrator'),
    org: 'Béjaïa · 2024',
    topics: 'Java, programmation orientée objet (POO), gestion des classes et objets, exceptions, collections, JDBC',
    doc: '/attestations/att_java_admin.pdf'
  },
  {
    name: L('Développeur mobile', 'Mobile Developer'),
    org: 'Institut Amis de JAVA (ATS), Béjaïa · 2023',
    topics: L(
      'Développement Android, programmation Java, interfaces XML, SQLite, gestion des bases de données mobiles',
      'Android development, Java programming, XML interfaces, SQLite, mobile database management'
    ),
    doc: '/attestations/att_dev_mobile.pdf'
  },
  {
    name: L('Java Développeur', 'Java Developer'),
    org: 'Béjaïa · 2021',
    topics: 'Java, programmation orientée objet (POO), structures de données, algorithmes, gestion des exceptions',
    doc: '/attestations/att_java_dev.pdf'
  },
  {
    name: L('Créateur de sites web', 'Website Creator'),
    org: 'Institut Amis de JAVA (ATS), Béjaïa · 2021',
    topics: L(
      'HTML5, CSS3, JavaScript, Bootstrap, PHP, MySQL, intégration web, hébergement et mise en ligne',
      'HTML5, CSS3, JavaScript, Bootstrap, PHP, MySQL, web integration, hosting and deployment'
    ),
    doc: '/attestations/att_creation_site_web.pdf'
  },
  {
    name: 'Machine Learning Crash Course',
    org: 'Google for Developers',
    topics: L(
      'Régression, classification, réseaux de neurones, embeddings, modèles de langage (LLMs), ML en production, AutoML',
      'Regression, classification, neural networks, embeddings, large language models (LLMs), production ML, AutoML'
    ),
    doc: ''
  },
];

export const qualities = L(
  ['Pensée critique', 'Curiosité scientifique', 'Rigueur', 'Esprit d’équipe', 'Autonomie', 'Adaptabilité'],
  ['Critical thinking', 'Scientific curiosity', 'Rigour', 'Teamwork', 'Autonomy', 'Adaptability'])
export const languages = [L('Français (B2)', 'French (B2)'), L('Anglais (B1)', 'English (B1)')]

export const T = {
  fr: {
    role: 'Étudiant en Master 2 Informatique · Intelligence Artificielle',
    home: 'Accueil', menu: 'Menu', closeMenu: 'Fermer le menu', nav: 'Navigation principale', follow: 'Me suivre', sections: 'Sections', top: 'Haut de page', mail: 'Écrire par email', linkedinCta: 'Me contacter sur LinkedIn', rights: 'Étudiant en Master 2 Informatique (IA). Stage de fin d’études en Data, ML et IA.',
    avail: 'Disponible pour un stage de fin d’études ', unavail: 'Actuellement indisponible',
    duration: ' dès fin mars 2027',
    intro: ['Passionné par la Data Science et l’IA, je recherche un ', 'stage de fin d’études de 12 semaines minimum', ' en Data, Machine Learning ou Intelligence Artificielle.'],
    about: 'Profil', aboutText: 'J’ai commencé par le développement web full stack avant de me spécialiser en IA. Au CRIL, j’ai travaillé sur l’incertitude et la calibration des LLMs ; j’ai aussi développé des applications basées sur les LLMs (RAG, MCP, Ollama) et travaillé sur des modèles CNN.',
    skills: 'Compétences', contact: 'Me contacter', mobility: 'Localisation', region: 'Lens, France',
    cv: 'Télécharger mon CV', exp: 'Expériences', edu: 'Formation', projects: 'Projets', certs: 'Certifications', more: 'Qualités & langues', langs: 'Langues',
    all: 'Tous', code: 'Code', demo: 'Démo', copy: 'Copier l’adresse', copied: 'Adresse copiée', theme: 'Changer de thème', skip: 'Aller au contenu', langLabel: 'Langue', viewDoc: 'Voir l’attestation', downloadDoc: 'Télécharger', close: 'Fermer', openDoc: 'Ouvrir le document',
  },
  en: {
    role: 'Master’s 2 student in Computer Science · Artificial Intelligence',
    home: 'Home', menu: 'Menu', closeMenu: 'Close menu', nav: 'Main navigation', follow: 'Follow me', sections: 'Sections', top: 'Back to top', mail: 'Send an email', linkedinCta: 'Contact me on LinkedIn', rights: 'Master’s 2 student in Computer Science (AI). End-of-studies internship in Data, ML and AI.',
    avail: 'Available for an end-of-studies internship ', unavail: 'Currently unavailable',
    duration: 'from late March 2027',
    intro: ['Passionate about Data Science and AI, I’m looking for an ', 'end-of-studies internship of at least 12 weeks', ' in Data, Machine Learning or Artificial Intelligence.'],
    about: 'Profile', aboutText: 'I started in full stack web development before specialising in AI. At CRIL, I worked on uncertainty and calibration of LLMs; I also built LLM-based applications (RAG, MCP, Ollama) and worked on CNN models.',
    skills: 'Skills', contact: 'Contact me', mobility: 'Location', region: 'Lens, France',
    cv: 'Download my résumé', exp: 'Experience', edu: 'Education', projects: 'Projects', certs: 'Certifications', more: 'Strengths & languages', langs: 'Languages',
    all: 'All', code: 'Code', demo: 'Demo', copy: 'Copy address', copied: 'Address copied', theme: 'Toggle theme', skip: 'Skip to content', langLabel: 'Language', viewDoc: 'View certificate', downloadDoc: 'Download', close: 'Close', openDoc: 'Open document',
  },
}
