import type { Course } from "../courses";
export const webSecurity: Course = {
  "slug": "web-application-security",
  "name": "Web Application Security: от HTTP до сигурен deployment",
  "cat": "Уеб и игри",
  "level": "Средно ниво",
  "summary": "Практичен курс по моделиране на заплахи, identity, sessions, authorization, XSS, injection, CSRF, SSRF, dependencies и защитено публикуване, съобразен с OWASP Top 10:2025. Всички лаборатории са локални и разрешени.",
  "outcomes": [
    "Разпознаваш trust boundaries и моделираш заплахи към приложение",
    "Прилагаш безопасно authentication, session и authorization",
    "Намаляваш риска от XSS, injection, CSRF, SSRF и secrets exposure",
    "Създаваш регресионни тестове и сигурен deployment checklist"
  ],
  "prereq": [
    "HTML и CSS уебсайт",
    "JavaScript за уеб",
    "Компютърни мрежи от нулата"
  ],
  "tools": [
    "Браузър с DevTools",
    "Python 3 и sqlite3",
    "Node.js по желание",
    "Локален toy HTTP server"
  ],
  "modules": [
    {
      "t": "Заплахи, доверие и атакуваема повърхност",
      "goal": "Правиш security анализ без да посягаш към реални чужди системи.",
      "l": [
        [
          "Trust boundaries и потокът на данни",
          75,
          "l"
        ],
        [
          "Threat modeling със STRIDE и abuse cases",
          75,
          "l"
        ],
        [
          "Валидация, каноникализация и безопасни грешки",
          75,
          "l"
        ],
        [
          "OWASP Top 10:2025 като рамка, не чеклист",
          75,
          "l"
        ]
      ]
    },
    {
      "t": "Identity, authentication и sessions",
      "goal": "Разделяш доказване на идентичност от разрешение за действие.",
      "l": [
        [
          "Authentication, MFA и защитен password storage",
          75,
          "l"
        ],
        [
          "Cookies, SameSite и session lifecycle",
          75,
          "l"
        ],
        [
          "Login throttling и account recovery",
          75,
          "l"
        ],
        [
          "OAuth и OpenID Connect на концептуално ниво",
          75,
          "l"
        ],
        [
          "Тест: Identity, authentication и sessions",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Authorization и клиентски инжекции",
      "goal": "Налагаш правила на сървъра и показваш потребителско съдържание безопасно.",
      "l": [
        [
          "Broken access control и ownership",
          75,
          "l"
        ],
        [
          "RBAC, ABAC и принцип на минимални права",
          75,
          "l"
        ],
        [
          "XSS: контексти и encoding",
          75,
          "l"
        ],
        [
          "Content Security Policy и trusted HTML",
          75,
          "l"
        ]
      ]
    },
    {
      "t": "Injection, CSRF и SSRF",
      "goal": "Контролираш границите между потребителски вход и привилегировани операции.",
      "l": [
        [
          "SQL injection: parameterized queries",
          75,
          "l"
        ],
        [
          "Command injection и safe process APIs",
          75,
          "l"
        ],
        [
          "CSRF: browser credentials и защитни механизми",
          75,
          "l"
        ],
        [
          "SSRF: защо сървърните URL fetches са опасни",
          75,
          "l"
        ],
        [
          "Тест: Injection, CSRF и SSRF",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Secrets, dependencies и сигурно публикуване",
      "goal": "Намаляваш риска от компрометирана зависимост и изтичане на тайни.",
      "l": [
        [
          "Secrets management и конфигурация",
          75,
          "l"
        ],
        [
          "Dependency and supply-chain security",
          75,
          "l"
        ],
        [
          "Security logging, privacy и incident response",
          75,
          "l"
        ],
        [
          "TLS, HTTP security headers и deployment checklist",
          75,
          "l"
        ]
      ]
    },
    {
      "t": "Defensive project и regression testing",
      "goal": "Превръщаш заплахите в сигурна реализация с тестове и документация.",
      "l": [
        [
          "Security test matrix по trust boundary",
          75,
          "l"
        ],
        [
          "Security headers и frontend защити",
          75,
          "l"
        ],
        [
          "Security CI gates и зависимости",
          75,
          "l"
        ],
        [
          "Threat modeling като жив документ",
          75,
          "l"
        ],
        [
          "Тест: Defensive project и regression testing",
          40,
          "q"
        ],
        [
          "Финален проект: Secure Learning Dashboard (local only)",
          300,
          "p"
        ]
      ]
    }
  ]
};
