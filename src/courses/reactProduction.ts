import type { Course } from "../courses";
export const reactProduction: Course = {
  "slug": "react-typescript-production",
  "name": "React + TypeScript: production frontend",
  "cat": "Уеб и игри",
  "level": "Средно – напреднало ниво",
  "summary": "Практически курс за надежден и достъпен React frontend с TypeScript, state, forms, routing, data fetching, testing, performance и production build. Проектът е мини DYRAXIUM learning dashboard.",
  "outcomes": [
    "Проектираш типизирани компоненти с правилни state граници",
    "Разделяш events от effects и управляваш async data",
    "Изграждаш достъпни форми и навигация с keyboard support",
    "Тестваш, измерваш и публикуваш frontend с проверима сборка"
  ],
  "prereq": [
    "JavaScript за уеб",
    "HTML и CSS уебсайт",
    "Git, testing и професионален software workflow"
  ],
  "tools": [
    "Node.js и pnpm",
    "TypeScript",
    "React",
    "Browser DevTools",
    "Git и локален dev server"
  ],
  "modules": [
    {
      "t": "TypeScript за надеждни интерфейси",
      "goal": "Използваш типовете за договори и обработваш непознат вход безопасно.",
      "l": [
        [
          "Type annotations, narrowing и unknown",
          85,
          "l"
        ],
        [
          "Union, discriminated union и exhaustive checks",
          85,
          "l"
        ],
        [
          "Generics, utility types и contracts",
          85,
          "l"
        ],
        [
          "tsconfig strict, path aliases и typecheck",
          85,
          "l"
        ]
      ]
    },
    {
      "t": "React компоненти, props и state",
      "goal": "Управляваш еднопосочен поток от данни и локални state граници.",
      "l": [
        [
          "JSX, компонентна композиция и ключове",
          85,
          "l"
        ],
        [
          "State, derived state и immutable updates",
          85,
          "l"
        ],
        [
          "Effects само за синхронизация",
          85,
          "l"
        ],
        [
          "Hooks, refs и custom hooks",
          85,
          "l"
        ],
        [
          "Тест: React компоненти, props и state",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Форми, маршрути и достъпност",
      "goal": "Изграждаш UI, който работи с клавиатура и помощни технологии.",
      "l": [
        [
          "Controlled forms и field validation",
          85,
          "l"
        ],
        [
          "Semantic HTML и WCAG навигация",
          85,
          "l"
        ],
        [
          "Routing, hash адреси и deep links",
          85,
          "l"
        ],
        [
          "Dialogs, focus trap и escape behavior",
          85,
          "l"
        ]
      ]
    },
    {
      "t": "Data fetching, async state и resilience",
      "goal": "Обработваш бавни, невалидни и отменени отговори без memory leaks.",
      "l": [
        [
          "fetch, AbortController и request lifecycle",
          85,
          "l"
        ],
        [
          "Async cache, stale data и оптимистични промени",
          85,
          "l"
        ],
        [
          "Runtime data schemas и API versioning",
          85,
          "l"
        ],
        [
          "Офлайн-first UI и localStorage/IndexedDB",
          85,
          "l"
        ],
        [
          "Тест: Data fetching, async state и resilience",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Testing, performance и устойчивост",
      "goal": "Мериш качество, а не визуална сложност.",
      "l": [
        [
          "Component tests с user interactions",
          85,
          "l"
        ],
        [
          "E2E, smoke tests и visual regression",
          85,
          "l"
        ],
        [
          "Profiler, memoization и lazy loading",
          85,
          "l"
        ],
        [
          "Web Vitals, motion и деградация",
          85,
          "l"
        ]
      ]
    },
    {
      "t": "Production build и финален dashboard",
      "goal": "Доставяш локално приложение с устойчиви тестове, достъпност и документирано поведение.",
      "l": [
        [
          "Project architecture и feature boundaries",
          85,
          "l"
        ],
        [
          "Build/deploy за статичен хостинг",
          85,
          "l"
        ],
        [
          "Security, accessibility и release checklist",
          85,
          "l"
        ],
        [
          "Code review и документация за поддръжка",
          85,
          "l"
        ],
        [
          "Тест: Production build и финален dashboard",
          40,
          "q"
        ],
        [
          "Финален проект: DYRAXIUM Learning Dashboard",
          320,
          "p"
        ]
      ]
    }
  ]
};
