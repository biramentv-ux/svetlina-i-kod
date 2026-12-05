import type { Course } from "../courses";
export const gitWorkflow: Course = {
  "slug": "git-testing-workflow",
  "name": "Git, testing и професионален software workflow",
  "cat": "Програмиране",
  "level": "Начално – средно ниво",
  "summary": "Практичен курс от Git обекти до професионални pull requests, от unit tests до безопасни CI проверки. Всичко започва в локално учебно хранилище.",
  "outcomes": [
    "Разбираш Git history, staging, branch и конфликт",
    "Пишеш unit, integration и E2E тестове и дебъгваш",
    "Защитаваш промяна чрез pull request, CI и code review",
    "Възстановяваш локална работа след грешна операция"
  ],
  "prereq": [
    "Програмиране от нулата",
    "Терминал и базови файлови операции"
  ],
  "tools": [
    "Git",
    "Python 3",
    "GitHub Actions (по желание)",
    "Текстов редактор"
  ],
  "modules": [
    {
      "t": "Git като база от обекти",
      "goal": "Обясняваш защо Git пази snapshots и как HEAD, index и working tree се различават.",
      "l": [
        [
          "Историята е граф: blob, tree и commit",
          65,
          "l"
        ],
        [
          "Working tree, staging и безопасен diff",
          65,
          "l"
        ],
        [
          ".gitignore, безопасност и amend",
          65,
          "l"
        ]
      ]
    },
    {
      "t": "Branches и възстановяване",
      "goal": "Решаваш конфликти и възстановяваш локална работа без ненужно изтриване на история.",
      "l": [
        [
          "Branch, detached HEAD и merge",
          65,
          "l"
        ],
        [
          "Merge conflict и rebase без паника",
          65,
          "l"
        ],
        [
          "Reflog, reset и revert",
          65,
          "l"
        ],
        [
          "Тест: Branches и възстановяване",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Pull requests и сътрудничество",
      "goal": "Разделяш работа на ясни промени, които могат да бъдат прегледани и проследени.",
      "l": [
        [
          "Remotes, fetch, pull и push",
          65,
          "l"
        ],
        [
          "Semantic commits и pull request описание",
          65,
          "l"
        ],
        [
          "Code review и защитен main",
          65,
          "l"
        ]
      ]
    },
    {
      "t": "Тестове от unit до end-to-end",
      "goal": "Разграничаваш какво проверява всеки тест и защо независимите fixtures са важни.",
      "l": [
        [
          "Unit tests и тестови граници",
          65,
          "l"
        ],
        [
          "Integration, E2E и тестова пирамида",
          65,
          "l"
        ],
        [
          "Mocks, fakes и dependency injection",
          65,
          "l"
        ],
        [
          "Тест: Тестове от unit до end-to-end",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Debugging и надеждност",
      "goal": "Превръщаш непредвидим дефект във възпроизводим тест и безопасно решение.",
      "l": [
        [
          "От грешка до минимален reproducer",
          65,
          "l"
        ],
        [
          "Logs, debugger и stack trace",
          65,
          "l"
        ],
        [
          "Flaky tests, regression и bisect",
          65,
          "l"
        ]
      ]
    },
    {
      "t": "CI, доставка и защита на промени",
      "goal": "Сглобяваш малък open-source workflow с проследими резултати и безопасен rollback.",
      "l": [
        [
          "GitHub Actions и матрица от проверки",
          65,
          "l"
        ],
        [
          "Доставки, версии и безопасен rollback",
          65,
          "l"
        ],
        [
          "SBOM, dependency review и сигурност на CI",
          65,
          "l"
        ],
        [
          "Тест: CI, доставка и защита на промени",
          40,
          "q"
        ],
        [
          "Финален проект: Open-source mini app с тестове и CI",
          260,
          "p"
        ]
      ]
    }
  ]
};
