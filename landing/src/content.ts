export type Lang = "en" | "ru" | "zh" | "fr" | "de" | "es";

export const BOT_URL = "https://t.me/theAiDailyBot";
export const BOT_HANDLE = "@theAiDailyBot";
export const GITHUB_URL = "https://github.com/IvanBurenin/daily-ai";

export const LANGUAGES: { value: Lang; label: string }[] = [
  { value: "ru", label: "Русский" },
  { value: "en", label: "English" },
  { value: "zh", label: "中文" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "es", label: "Español" },
];

type FeatureIcon = "habit" | "goal" | "task" | "garden" | "ai" | "progress";

export const copy = {
  en: {
    langLabel: "Language",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    nav: {
      features: "Features",
      garden: "Garden",
      ai: "AI",
      progress: "Progress",
      start: "Get started",
    },
    cta: "Open in Telegram",
    hero: {
      title: "A quiet garden for your habits",
      lede: "Habits, goals and a garden that grows with you. All inside Telegram.",
      primary: "Open @theAiDailyBot",
      secondary: "See how it works",
      note: "No installs and no separate account.",
      treeAlt: "A tree in the Daily garden",
    },
    facts: [
      { value: "52", label: "shop items" },
      { value: "12", label: "garden themes" },
      { value: "12×12", label: "garden grid" },
      { value: "1", label: "bot instead of apps" },
    ],
    features: {
      title: "Small actions. The bigger picture.",
      lede: "Daily doesn't turn your day into a checklist. It helps you keep a rhythm and see what is actually growing.",
      items: [
        {
          icon: "habit" as FeatureIcon,
          title: "Habits",
          text: "Daily or selected weekdays. Counters, duration, streaks and flexible check-ins.",
        },
        {
          icon: "goal" as FeatureIcon,
          title: "Goals",
          text: "Manual goals or goals linked to a habit. Deadline, progress and a reward when done.",
        },
        {
          icon: "task" as FeatureIcon,
          title: "Tasks and notes",
          text: "Tasks for the day and notes that stay close — no matter which date you open.",
        },
        {
          icon: "garden" as FeatureIcon,
          title: "Garden",
          text: "A 12×12 grid, 52 items and 12 themes. Trees, flowers, paths, lights and pets.",
        },
        {
          icon: "ai" as FeatureIcon,
          title: "AI assistant",
          text: "Creates habits, checks in, builds goals and decorates the garden — in plain words.",
        },
        {
          icon: "progress" as FeatureIcon,
          title: "Progress",
          text: "Calendar, weekdays, streaks, coins and completed goals in one place.",
        },
      ],
    },
    garden: {
      title: "The garden doesn't ask for perfect",
      lede: "Every completed habit earns coins. Coins turn into trees, flowers, paths and light — without pressure or obligation.",
      bullets: [
        "52 items in the shop",
        "12 themes and 6 textures",
        "Purchases only after confirmation",
      ],
      sim: {
        label: "Daily garden — interactive scene",
        badge: "Garden · 12 × 12",
        hint: "Drag to rotate · Wheel or buttons to zoom",
        hintTouch: "Drag to rotate · Zoom with buttons",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        reset: "Reset view",
        controls: "Garden controls",
        keyboard: "Arrow keys rotate the garden, plus and minus change the zoom.",
      },
      cta: "Open the garden in Telegram",
    },
    aiAlt: "Daily AI assistant",
    ai: {
      title: "Say it. Daily handles it.",
      lede: "Ask it to add a habit, check in, build a goal or decorate the garden. The assistant works in the bot and in the app.",
      bullets: [
        "Creates and edits habits and goals",
        "Checks in habits and tasks",
        "Purchases and deletions need confirmation",
        "Habit, goal, task and garden changes can be undone",
      ],
      examples: ["Add a habit to drink water", "What do I have today?", "Decorate the garden with flowers"],
      examplesLabel: "Example prompts",
    },
    progressAlt: "Daily progress screen",
    progress: {
      title: "See what's working",
      lede: "Adherence, streaks, perfect days, coins and goals — for a week, a month or a quarter. No pressure and no comparisons.",
      bullets: [
        "Calendar with details for every day",
        "Adherence by weekday",
        "Economy: earned, spent, balance",
        "Completed goals and tasks",
      ],
      cta: "Open progress in the bot",
    },
    steps: {
      title: "Start with one habit",
      lede: "Three steps and Daily is already part of your day.",
      items: [
        {
          title: "Open the bot",
          text: "Tap Start. Daily asks your name and suggests the first habits.",
        },
        {
          title: "Pick your rhythm",
          text: "Every day or selected weekdays. Water, movement, reading — anything.",
        },
        {
          title: "Check in and grow",
          text: "Every closed day earns coins and moves the garden forward.",
        },
      ],
    },
    final: {
      title: "One small step today",
      lede: "Habits, goals and a garden are already waiting in Telegram.",
      cta: "Open @theAiDailyBot",
    },
    footer: {
      tagline: "Habits, goals and a quiet garden in Telegram.",
      telegram: "Telegram",
      github: "GitHub",
      top: "Back to top",
    },
  },
  ru: {
    langLabel: "Язык",
    menu: "Меню",
    close: "Закрыть",
    skip: "К содержанию",
    mainNav: "Основная навигация",
    mobileNav: "Мобильная навигация",
    nav: {
      features: "Возможности",
      garden: "Сад",
      ai: "ИИ",
      progress: "Прогресс",
      start: "Как начать",
    },
    cta: "Открыть в Telegram",
    hero: {
      title: "Тихий сад твоих привычек",
      lede: "Привычки, цели и сад, который растёт вместе с тобой. Всё внутри Telegram.",
      primary: "Открыть @theAiDailyBot",
      secondary: "Как это устроено",
      note: "Без установки и отдельного аккаунта.",
      treeAlt: "Дерево в саду Daily",
    },
    facts: [
      { value: "52", label: "предмета в магазине" },
      { value: "12", label: "тем сада" },
      { value: "12×12", label: "клеток для сада" },
      { value: "1", label: "бот вместо приложений" },
    ],
    features: {
      title: "Маленькие действия. Большая картина.",
      lede: "Daily не превращает день в список галочек. Он помогает держать ритм и видеть, что получается.",
      items: [
        {
          icon: "habit" as FeatureIcon,
          title: "Привычки",
          text: "Ежедневно или по дням недели. Счётчики, длительность, серии и гибкие отметки.",
        },
        {
          icon: "goal" as FeatureIcon,
          title: "Цели",
          text: "Ручные и привязанные к привычкам. Дедлайн, прогресс и награда за завершение.",
        },
        {
          icon: "task" as FeatureIcon,
          title: "Дела и заметки",
          text: "Дела на день и заметки, которые всегда под рукой — независимо от даты.",
        },
        {
          icon: "garden" as FeatureIcon,
          title: "Сад",
          text: "12×12, 52 предмета и 12 тем. Деревья, цветы, дорожки, свет и питомцы.",
        },
        {
          icon: "ai" as FeatureIcon,
          title: "ИИ-ассистент",
          text: "Создаёт привычки, отмечает дни, собирает цели и украшает сад — словами.",
        },
        {
          icon: "progress" as FeatureIcon,
          title: "Прогресс",
          text: "Календарь, дни недели, серии, монеты и завершённые цели в одном месте.",
        },
      ],
    },
    garden: {
      title: "Сад не требует идеальности",
      lede: "Каждая выполненная привычка приносит монеты. Монеты превращаются в деревья, цветы, дорожки и свет — без спешки и обязательств.",
      bullets: [
        "52 предмета в магазине",
        "12 тем и 6 текстур",
        "Покупки — только после подтверждения",
      ],
      sim: {
        label: "Сад Daily — интерактивная сцена",
        badge: "Сад · 12 × 12",
        hint: "Потяни, чтобы повернуть · Колесо или кнопки — масштаб",
        hintTouch: "Потяни, чтобы повернуть · Масштаб кнопками",
        zoomIn: "Приблизить",
        zoomOut: "Отдалить",
        reset: "Сбросить вид",
        controls: "Управление садом",
        keyboard: "Стрелки поворачивают сад, плюс и минус меняют масштаб.",
      },
      cta: "Открыть сад в Telegram",
    },
    aiAlt: "ИИ-ассистент Daily",
    ai: {
      title: "Скажи словами — Daily сделает",
      lede: "Попроси добавить привычку, отметить день, собрать цель или украсить сад. Ассистент работает и в боте, и в приложении.",
      bullets: [
        "Создаёт и меняет привычки и цели",
        "Отмечает дела и привычки",
        "Покупки и удаления — через подтверждение",
        "Изменения привычек, целей, дел и сада можно отменить",
      ],
      examples: ["Добавь привычку пить воду", "Что у меня на сегодня?", "Укрась сад цветами"],
      examplesLabel: "Примеры запросов",
    },
    progressAlt: "Экран прогресса Daily",
    progress: {
      title: "Видно, что получается",
      lede: "Выполнение, серии, идеальные дни, монеты и цели — за неделю, месяц или квартал. Без давления и сравнений.",
      bullets: [
        "Календарь с деталями каждого дня",
        "График по дням недели",
        "Экономика: заработано, потрачено, баланс",
        "Завершённые цели и дела",
      ],
      cta: "Открыть прогресс в боте",
    },
    steps: {
      title: "Начни с одной привычки",
      lede: "Три шага — и Daily уже часть дня.",
      items: [
        {
          title: "Открой бота",
          text: "Нажми Start. Daily спросит имя и предложит первые привычки.",
        },
        {
          title: "Выбери ритм",
          text: "Каждый день или по дням недели. Вода, зарядка, чтение — что угодно.",
        },
        {
          title: "Отмечай и расти",
          text: "Каждый закрытый день приносит монеты и двигает сад.",
        },
      ],
    },
    final: {
      title: "Один маленький шаг сегодня",
      lede: "Привычки, цели и сад уже ждут в Telegram.",
      cta: "Открыть @theAiDailyBot",
    },
    footer: {
      tagline: "Привычки, цели и тихий сад в Telegram.",
      telegram: "Telegram",
      github: "GitHub",
      top: "Наверх",
    },
  },
  zh: {
    langLabel: "语言",
    menu: "菜单",
    close: "关闭",
    skip: "跳到内容",
    mainNav: "主导航",
    mobileNav: "移动导航",
    nav: {
      features: "功能",
      garden: "花园",
      ai: "AI",
      progress: "进度",
      start: "开始使用",
    },
    cta: "在 Telegram 中打开",
    hero: {
      title: "给你的习惯，\n留一座安静花园",
      lede: "习惯、目标和一座与你一起成长的花园。全部都在 Telegram 里。",
      primary: "打开 @theAiDailyBot",
      secondary: "了解它如何运作",
      note: "无需安装，也无需单独注册账号。",
      treeAlt: "Daily 花园中的一棵树",
    },
    facts: [
      { value: "52", label: "件商店物品" },
      { value: "12", label: "个花园主题" },
      { value: "12×12", label: "格花园网格" },
      { value: "1", label: "个机器人替代多个应用" },
    ],
    features: {
      title: "小小的行动，清晰的全局。",
      lede: "Daily 不会把你的每一天变成一张勾选清单。它帮你保持节奏，并看见真正在成长的东西。",
      items: [
        {
          icon: "habit" as FeatureIcon,
          title: "习惯",
          text: "每天或指定星期。支持计数、时长、连续记录和灵活打卡。",
        },
        {
          icon: "goal" as FeatureIcon,
          title: "目标",
          text: "手动目标或与习惯关联的目标。截止日期、进度和完成奖励。",
        },
        {
          icon: "task" as FeatureIcon,
          title: "待办与笔记",
          text: "当天待办和随时可见的笔记——不受日期限制。",
        },
        {
          icon: "garden" as FeatureIcon,
          title: "花园",
          text: "12×12 网格、52 件物品和 12 个主题。树木、花朵、小径、灯光和宠物。",
        },
        {
          icon: "ai" as FeatureIcon,
          title: "AI 助手",
          text: "用自然语言创建习惯、打卡、设定目标并装饰花园。",
        },
        {
          icon: "progress" as FeatureIcon,
          title: "进度",
          text: "日历、星期、连续记录、金币和已完成目标，都在一个地方。",
        },
      ],
    },
    garden: {
      title: "花园不要求完美",
      lede: "每个完成的习惯都会带来金币。金币会变成树木、花朵、小径和灯光——不催促，也不强求。",
      bullets: [
        "商店中有 52 件物品",
        "12 个主题和 6 种纹理",
        "购买前都会先确认",
      ],
      sim: {
        label: "Daily 花园——互动场景",
        badge: "花园 · 12 × 12",
        hint: "拖动旋转 · 滚轮或按钮缩放",
        hintTouch: "拖动旋转 · 用按钮缩放",
        zoomIn: "放大",
        zoomOut: "缩小",
        reset: "重置视角",
        controls: "花园控制",
        keyboard: "方向键旋转花园，加号和减号改变缩放。",
      },
      cta: "在 Telegram 中打开花园",
    },
    aiAlt: "Daily AI 助手",
    ai: {
      title: "说出来，Daily 来完成。",
      lede: "让它添加习惯、打卡、设定目标或装饰花园。助手在机器人和应用中都能工作。",
      bullets: [
        "创建和编辑习惯与目标",
        "为习惯和待办打卡",
        "购买和删除需要确认",
        "习惯、目标、待办和花园的更改都可以撤销",
      ],
      examples: ["添加一个喝水的习惯", "我今天有什么安排？", "用花朵装饰花园"],
      examplesLabel: "示例请求",
    },
    progressAlt: "Daily 进度页面",
    progress: {
      title: "看见什么在起作用",
      lede: "完成率、连续记录、完美日、金币和目标——按周、按月或按季度查看。没有压力，也不做比较。",
      bullets: [
        "包含每天详情的日历",
        "按星期统计的完成率",
        "经济：赚取、花费、余额",
        "已完成的目标和待办",
      ],
      cta: "在机器人中打开进度",
    },
    steps: {
      title: "从一个习惯开始",
      lede: "三步之后，Daily 就已经成为你一天的一部分。",
      items: [
        {
          title: "打开机器人",
          text: "点击 Start。Daily 会询问你的名字，并推荐第一批习惯。",
        },
        {
          title: "选择节奏",
          text: "每天或指定星期。喝水、运动、阅读——任何事都可以。",
        },
        {
          title: "打卡并成长",
          text: "每一个完成的日子都会带来金币，并推动花园成长。",
        },
      ],
    },
    final: {
      title: "今天迈出一小步",
      lede: "习惯、目标和花园已经在 Telegram 里等你。",
      cta: "打开 @theAiDailyBot",
    },
    footer: {
      tagline: "在 Telegram 里养成习惯、实现目标，拥有一座安静的花园。",
      telegram: "Telegram",
      github: "GitHub",
      top: "回到顶部",
    },
  },
  fr: {
    langLabel: "Langue",
    menu: "Menu",
    close: "Fermer",
    skip: "Aller au contenu",
    mainNav: "Navigation principale",
    mobileNav: "Navigation mobile",
    nav: {
      features: "Fonctionnalités",
      garden: "Jardin",
      ai: "IA",
      progress: "Progrès",
      start: "Commencer",
    },
    cta: "Ouvrir dans Telegram",
    hero: {
      title: "Un jardin tranquille pour vos habitudes",
      lede: "Des habitudes, des objectifs et un jardin qui grandit avec vous. Tout dans Telegram.",
      primary: "Ouvrir @theAiDailyBot",
      secondary: "Comment ça marche",
      note: "Sans installation ni compte séparé.",
      treeAlt: "Un arbre dans le jardin Daily",
    },
    facts: [
      { value: "52", label: "objets dans la boutique" },
      { value: "12", label: "thèmes de jardin" },
      { value: "12×12", label: "grille du jardin" },
      { value: "1", label: "bot au lieu d'applications" },
    ],
    features: {
      title: "De petites actions. Une vue d'ensemble.",
      lede: "Daily ne transforme pas votre journée en liste de cases à cocher. Il vous aide à garder un rythme et à voir ce qui pousse vraiment.",
      items: [
        {
          icon: "habit" as FeatureIcon,
          title: "Habitudes",
          text: "Chaque jour ou certains jours de la semaine. Compteurs, durée, séries et pointages flexibles.",
        },
        {
          icon: "goal" as FeatureIcon,
          title: "Objectifs",
          text: "Objectifs manuels ou liés à une habitude. Échéance, progression et récompense à la clé.",
        },
        {
          icon: "task" as FeatureIcon,
          title: "Tâches et notes",
          text: "Les tâches du jour et des notes toujours à portée de main, quelle que soit la date.",
        },
        {
          icon: "garden" as FeatureIcon,
          title: "Jardin",
          text: "Une grille 12×12, 52 objets et 12 thèmes. Arbres, fleurs, chemins, lumières et animaux.",
        },
        {
          icon: "ai" as FeatureIcon,
          title: "Assistant IA",
          text: "Crée des habitudes, pointe, construit des objectifs et décore le jardin — en langage naturel.",
        },
        {
          icon: "progress" as FeatureIcon,
          title: "Progrès",
          text: "Calendrier, jours de la semaine, séries, pièces et objectifs terminés au même endroit.",
        },
      ],
    },
    garden: {
      title: "Le jardin n'exige pas la perfection",
      lede: "Chaque habitude terminée rapporte des pièces. Les pièces deviennent des arbres, des fleurs, des chemins et de la lumière — sans pression ni obligation.",
      bullets: [
        "52 objets dans la boutique",
        "12 thèmes et 6 textures",
        "Les achats sont toujours confirmés",
      ],
      sim: {
        label: "Jardin Daily — scène interactive",
        badge: "Jardin · 12 × 12",
        hint: "Glissez pour tourner · Molette ou boutons pour zoomer",
        hintTouch: "Glissez pour tourner · Zoomez avec les boutons",
        zoomIn: "Zoom avant",
        zoomOut: "Zoom arrière",
        reset: "Réinitialiser la vue",
        controls: "Contrôles du jardin",
        keyboard: "Les flèches font tourner le jardin, plus et moins changent le zoom.",
      },
      cta: "Ouvrir le jardin dans Telegram",
    },
    aiAlt: "Assistant IA Daily",
    ai: {
      title: "Dites-le. Daily s'en occupe.",
      lede: "Demandez-lui d'ajouter une habitude, de pointer, de créer un objectif ou de décorer le jardin. L'assistant fonctionne dans le bot et dans l'application.",
      bullets: [
        "Crée et modifie habitudes et objectifs",
        "Pointe les habitudes et les tâches",
        "Les achats et suppressions demandent une confirmation",
        "Les modifications d'habitudes, d'objectifs, de tâches et de jardin peuvent être annulées",
      ],
      examples: ["Ajoute une habitude de boire de l'eau", "Qu'est-ce que j'ai aujourd'hui ?", "Décore le jardin avec des fleurs"],
      examplesLabel: "Exemples de requêtes",
    },
    progressAlt: "Écran de progression Daily",
    progress: {
      title: "Voir ce qui fonctionne",
      lede: "Assiduité, séries, journées parfaites, pièces et objectifs — pour une semaine, un mois ou un trimestre. Sans pression ni comparaison.",
      bullets: [
        "Calendrier avec le détail de chaque jour",
        "Assiduité par jour de la semaine",
        "Économie : gagné, dépensé, solde",
        "Objectifs et tâches terminés",
      ],
      cta: "Ouvrir les progrès dans le bot",
    },
    steps: {
      title: "Commencez par une habitude",
      lede: "Trois étapes et Daily fait déjà partie de votre journée.",
      items: [
        {
          title: "Ouvrez le bot",
          text: "Appuyez sur Start. Daily demande votre nom et propose les premières habitudes.",
        },
        {
          title: "Choisissez votre rythme",
          text: "Chaque jour ou certains jours. Eau, mouvement, lecture — ce que vous voulez.",
        },
        {
          title: "Pointez et grandissez",
          text: "Chaque journée terminée rapporte des pièces et fait avancer le jardin.",
        },
      ],
    },
    final: {
      title: "Un petit pas aujourd'hui",
      lede: "Les habitudes, les objectifs et le jardin vous attendent déjà dans Telegram.",
      cta: "Ouvrir @theAiDailyBot",
    },
    footer: {
      tagline: "Habitudes, objectifs et un jardin tranquille dans Telegram.",
      telegram: "Telegram",
      github: "GitHub",
      top: "Haut de page",
    },
  },
  de: {
    langLabel: "Sprache",
    menu: "Menü",
    close: "Schließen",
    skip: "Zum Inhalt springen",
    mainNav: "Hauptnavigation",
    mobileNav: "Mobile Navigation",
    nav: {
      features: "Funktionen",
      garden: "Garten",
      ai: "KI",
      progress: "Fortschritt",
      start: "Loslegen",
    },
    cta: "In Telegram öffnen",
    hero: {
      title: "Ein stiller Garten für deine Gewohnheiten",
      lede: "Gewohnheiten, Ziele und ein Garten, der mit dir wächst. Alles in Telegram.",
      primary: "Öffne @theAiDailyBot",
      secondary: "So funktioniert es",
      note: "Keine Installation und kein separates Konto.",
      treeAlt: "Ein Baum im Daily-Garten",
    },
    facts: [
      { value: "52", label: "Artikel im Shop" },
      { value: "12", label: "Garten-Themes" },
      { value: "12×12", label: "Gartenraster" },
      { value: "1", label: "Bot statt Apps" },
    ],
    features: {
      title: "Kleine Schritte. Das große Ganze.",
      lede: "Daily macht deinen Tag nicht zur Checkliste. Es hilft dir, einen Rhythmus zu halten und zu sehen, was wirklich wächst.",
      items: [
        {
          icon: "habit" as FeatureIcon,
          title: "Gewohnheiten",
          text: "Täglich oder an ausgewählten Wochentagen. Zähler, Dauer, Serien und flexible Check-ins.",
        },
        {
          icon: "goal" as FeatureIcon,
          title: "Ziele",
          text: "Manuelle Ziele oder Ziele, die mit einer Gewohnheit verknüpft sind. Frist, Fortschritt und Belohnung.",
        },
        {
          icon: "task" as FeatureIcon,
          title: "Aufgaben und Notizen",
          text: "Aufgaben für den Tag und Notizen, die immer griffbereit sind — unabhängig vom Datum.",
        },
        {
          icon: "garden" as FeatureIcon,
          title: "Garten",
          text: "Ein 12×12-Raster, 52 Objekte und 12 Themes. Bäume, Blumen, Wege, Licht und Tiere.",
        },
        {
          icon: "ai" as FeatureIcon,
          title: "KI-Assistent",
          text: "Erstellt Gewohnheiten, hakt ab, baut Ziele und schmückt den Garten — in einfachen Worten.",
        },
        {
          icon: "progress" as FeatureIcon,
          title: "Fortschritt",
          text: "Kalender, Wochentage, Serien, Münzen und abgeschlossene Ziele an einem Ort.",
        },
      ],
    },
    garden: {
      title: "Der Garten verlangt keine Perfektion",
      lede: "Jede erledigte Gewohnheit bringt Münzen. Münzen werden zu Bäumen, Blumen, Wegen und Licht — ohne Druck und ohne Verpflichtung.",
      bullets: [
        "52 Objekte im Shop",
        "12 Themes und 6 Texturen",
        "Käufe erst nach Bestätigung",
      ],
      sim: {
        label: "Daily-Garten — interaktive Szene",
        badge: "Garten · 12 × 12",
        hint: "Ziehen zum Drehen · Mausrad oder Buttons zum Zoomen",
        hintTouch: "Ziehen zum Drehen · Zoomen mit Buttons",
        zoomIn: "Vergrößern",
        zoomOut: "Verkleinern",
        reset: "Ansicht zurücksetzen",
        controls: "Garten-Steuerung",
        keyboard: "Pfeiltasten drehen den Garten, Plus und Minus ändern den Zoom.",
      },
      cta: "Garten in Telegram öffnen",
    },
    aiAlt: "Daily KI-Assistent",
    ai: {
      title: "Sag es. Daily erledigt es.",
      lede: "Bitte darum, eine Gewohnheit hinzuzufügen, abzuhaken, ein Ziel zu bauen oder den Garten zu schmücken. Der Assistent funktioniert im Bot und in der App.",
      bullets: [
        "Erstellt und bearbeitet Gewohnheiten und Ziele",
        "Hakt Gewohnheiten und Aufgaben ab",
        "Käufe und Löschungen brauchen eine Bestätigung",
        "Änderungen an Gewohnheiten, Zielen, Aufgaben und Garten lassen sich rückgängig machen",
      ],
      examples: ["Füge eine Gewohnheit zum Wassertrinken hinzu", "Was habe ich heute?", "Schmücke den Garten mit Blumen"],
      examplesLabel: "Beispielanfragen",
    },
    progressAlt: "Daily-Fortschrittsbildschirm",
    progress: {
      title: "Sieh, was funktioniert",
      lede: "Erfüllung, Serien, perfekte Tage, Münzen und Ziele — für eine Woche, einen Monat oder ein Quartal. Ohne Druck und ohne Vergleiche.",
      bullets: [
        "Kalender mit Details zu jedem Tag",
        "Erfüllung nach Wochentag",
        "Wirtschaft: verdient, ausgegeben, Saldo",
        "Abgeschlossene Ziele und Aufgaben",
      ],
      cta: "Fortschritt im Bot öffnen",
    },
    steps: {
      title: "Starte mit einer Gewohnheit",
      lede: "Drei Schritte und Daily ist schon Teil deines Tages.",
      items: [
        {
          title: "Öffne den Bot",
          text: "Tippe auf Start. Daily fragt nach deinem Namen und schlägt die ersten Gewohnheiten vor.",
        },
        {
          title: "Wähle deinen Rhythmus",
          text: "Jeden Tag oder an ausgewählten Wochentagen. Wasser, Bewegung, Lesen — was du willst.",
        },
        {
          title: "Abhaken und wachsen",
          text: "Jeder geschlossene Tag bringt Münzen und bringt den Garten voran.",
        },
      ],
    },
    final: {
      title: "Ein kleiner Schritt heute",
      lede: "Gewohnheiten, Ziele und der Garten warten schon in Telegram.",
      cta: "Öffne @theAiDailyBot",
    },
    footer: {
      tagline: "Gewohnheiten, Ziele und ein stiller Garten in Telegram.",
      telegram: "Telegram",
      github: "GitHub",
      top: "Nach oben",
    },
  },
  es: {
    langLabel: "Idioma",
    menu: "Menú",
    close: "Cerrar",
    skip: "Ir al contenido",
    mainNav: "Navegación principal",
    mobileNav: "Navegación móvil",
    nav: {
      features: "Funciones",
      garden: "Jardín",
      ai: "IA",
      progress: "Progreso",
      start: "Empezar",
    },
    cta: "Abrir en Telegram",
    hero: {
      title: "Un jardín tranquilo para tus hábitos",
      lede: "Hábitos, metas y un jardín que crece contigo. Todo dentro de Telegram.",
      primary: "Abrir @theAiDailyBot",
      secondary: "Cómo funciona",
      note: "Sin instalaciones y sin una cuenta aparte.",
      treeAlt: "Un árbol en el jardín de Daily",
    },
    facts: [
      { value: "52", label: "objetos en la tienda" },
      { value: "12", label: "temas de jardín" },
      { value: "12×12", label: "cuadrícula del jardín" },
      { value: "1", label: "bot en lugar de apps" },
    ],
    features: {
      title: "Pequeñas acciones. Una imagen completa.",
      lede: "Daily no convierte tu día en una lista de casillas. Te ayuda a mantener un ritmo y a ver lo que de verdad está creciendo.",
      items: [
        {
          icon: "habit" as FeatureIcon,
          title: "Hábitos",
          text: "Cada día o días concretos de la semana. Contadores, duración, rachas y registros flexibles.",
        },
        {
          icon: "goal" as FeatureIcon,
          title: "Metas",
          text: "Metas manuales o vinculadas a un hábito. Fecha límite, progreso y recompensa al terminar.",
        },
        {
          icon: "task" as FeatureIcon,
          title: "Tareas y notas",
          text: "Tareas del día y notas siempre a mano, sin importar la fecha.",
        },
        {
          icon: "garden" as FeatureIcon,
          title: "Jardín",
          text: "Una cuadrícula de 12×12, 52 objetos y 12 temas. Árboles, flores, caminos, luces y mascotas.",
        },
        {
          icon: "ai" as FeatureIcon,
          title: "Asistente de IA",
          text: "Crea hábitos, registra días, arma metas y decora el jardín — con palabras sencillas.",
        },
        {
          icon: "progress" as FeatureIcon,
          title: "Progreso",
          text: "Calendario, días de la semana, rachas, monedas y metas completadas en un solo lugar.",
        },
      ],
    },
    garden: {
      title: "El jardín no exige perfección",
      lede: "Cada hábito completado da monedas. Las monedas se convierten en árboles, flores, caminos y luz — sin prisa ni obligación.",
      bullets: [
        "52 objetos en la tienda",
        "12 temas y 6 texturas",
        "Las compras siempre se confirman",
      ],
      sim: {
        label: "Jardín de Daily — escena interactiva",
        badge: "Jardín · 12 × 12",
        hint: "Arrastra para girar · Rueda o botones para el zoom",
        hintTouch: "Arrastra para girar · Zoom con botones",
        zoomIn: "Acercar",
        zoomOut: "Alejar",
        reset: "Restablecer vista",
        controls: "Controles del jardín",
        keyboard: "Las flechas giran el jardín, más y menos cambian el zoom.",
      },
      cta: "Abrir el jardín en Telegram",
    },
    aiAlt: "Asistente de IA de Daily",
    ai: {
      title: "Dilo. Daily lo hace.",
      lede: "Pídele que añada un hábito, registre el día, cree una meta o decore el jardín. El asistente funciona en el bot y en la app.",
      bullets: [
        "Crea y edita hábitos y metas",
        "Registra hábitos y tareas",
        "Las compras y eliminaciones necesitan confirmación",
        "Los cambios en hábitos, metas, tareas y jardín se pueden deshacer",
      ],
      examples: ["Añade un hábito para beber agua", "¿Qué tengo hoy?", "Decora el jardín con flores"],
      examplesLabel: "Ejemplos de peticiones",
    },
    progressAlt: "Pantalla de progreso de Daily",
    progress: {
      title: "Mira lo que está funcionando",
      lede: "Cumplimiento, rachas, días perfectos, monedas y metas — por semana, mes o trimestre. Sin presión y sin comparaciones.",
      bullets: [
        "Calendario con el detalle de cada día",
        "Cumplimiento por día de la semana",
        "Economía: ganado, gastado, saldo",
        "Metas y tareas completadas",
      ],
      cta: "Abrir el progreso en el bot",
    },
    steps: {
      title: "Empieza con un hábito",
      lede: "Tres pasos y Daily ya forma parte de tu día.",
      items: [
        {
          title: "Abre el bot",
          text: "Pulsa Start. Daily te pregunta tu nombre y te propone los primeros hábitos.",
        },
        {
          title: "Elige tu ritmo",
          text: "Cada día o días concretos. Agua, movimiento, lectura — lo que quieras.",
        },
        {
          title: "Registra y crece",
          text: "Cada día cerrado da monedas y hace avanzar el jardín.",
        },
      ],
    },
    final: {
      title: "Un pequeño paso hoy",
      lede: "Los hábitos, las metas y el jardín ya te esperan en Telegram.",
      cta: "Abrir @theAiDailyBot",
    },
    footer: {
      tagline: "Hábitos, metas y un jardín tranquilo en Telegram.",
      telegram: "Telegram",
      github: "GitHub",
      top: "Volver arriba",
    },
  },
} as const;

export type Copy = (typeof copy)[Lang];

export const meta: Record<Lang, { title: string; description: string }> = {
  en: {
    title: "Daily — a quiet garden for your habits",
    description:
      "Daily — habits, goals and a quiet garden in Telegram. Small steps, clear goals and a garden that grows with you.",
  },
  ru: {
    title: "Daily — тихий сад твоих привычек",
    description:
      "Daily — привычки, цели и тихий сад в Telegram. Маленькие шаги, ясные цели и сад, который растёт вместе с тобой.",
  },
  zh: {
    title: "Daily — 给你的习惯，留一座安静花园",
    description:
      "Daily — 在 Telegram 中养成习惯、实现目标，拥有一座安静的花园。小小的步伐，清晰的目标，一座与你一起成长的花园。",
  },
  fr: {
    title: "Daily — un jardin tranquille pour vos habitudes",
    description:
      "Daily — des habitudes, des objectifs et un jardin tranquille dans Telegram. De petits pas, des objectifs clairs et un jardin qui grandit avec vous.",
  },
  de: {
    title: "Daily — ein stiller Garten für deine Gewohnheiten",
    description:
      "Daily — Gewohnheiten, Ziele und ein stiller Garten in Telegram. Kleine Schritte, klare Ziele und ein Garten, der mit dir wächst.",
  },
  es: {
    title: "Daily — un jardín tranquilo para tus hábitos",
    description:
      "Daily — hábitos, metas y un jardín tranquilo en Telegram. Pequeños pasos, metas claras y un jardín que crece contigo.",
  },
};
