export type Lang = "ru" | "en";

export const BOT_URL = "https://t.me/theAiDailyBot";
export const BOT_HANDLE = "@theAiDailyBot";
export const GITHUB_URL = "https://github.com/IvanBurenin/daily-ai";

type FeatureIcon = "habit" | "goal" | "task" | "garden" | "ai" | "progress";

export const copy = {
  ru: {
    langLabel: "Язык",
    menu: "Меню",
    close: "Закрыть",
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
    },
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
  en: {
    langLabel: "Language",
    menu: "Menu",
    close: "Close",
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
    },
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
} as const;

export type Copy = (typeof copy)[Lang];
