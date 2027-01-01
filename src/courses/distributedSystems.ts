import type { Course } from "../courses";
export const distributedSystems: Course = {
  "slug": "distributed-systems-praktika",
  "name": "Distributed Systems: репликация, консистентност и toy KV",
  "cat": "Програмиране",
  "level": "Средно – напреднало ниво",
  "summary": "Специализация по модели на отказ, репликация, часовници, кворуми, партиции, идемпотентност и проверим toy replicated key-value service. Надгражда мрежи, SQL и OS, без да ги преподава отначало.",
  "outcomes": [
    "Класифицираш откази, партиции и модели на консистентност",
    "Реализираш репликация с версии, кворум и ясна конфликтна политика",
    "Доказваш идемпотентност, retry и поведение при частичен отказ",
    "Измерваш toy KV с тестове за quorum, stale read и възстановяване"
  ],
  "prereq": [
    "Компютърни мрежи от нулата",
    "SQL и дизайн на бази данни",
    "Operating Systems: процеси, памет и системни интерфейси"
  ],
  "tools": [
    "Python 3",
    "локални процеси или in-process replicas",
    "SQLite или dict store",
    "unittest",
    "synthetic keys"
  ],
  "modules": [
    {
      "t": "Модел на разпределена система",
      "goal": "Описваш възли, съобщения и откази без да приемаш надеждна мрежа или общ часовник.",
      "l": [
        [
          "Възли, съобщения и защо локалният процес не е достатъчен модел",
          110,
          "l"
        ],
        [
          "Видове откази: crash, omission, Byzantine като граница на курса",
          110,
          "l"
        ],
        [
          "Safety, liveness и какво може да обещае toy системата",
          110,
          "l"
        ]
      ]
    },
    {
      "t": "Репликация и консистентност",
      "goal": "Избираш replica роля и модел на четене с измерими последствия.",
      "l": [
        [
          "Primary-backup, leader и follower",
          110,
          "l"
        ],
        [
          "Strong, eventual и causal consistency с примери за четене",
          110,
          "l"
        ],
        [
          "Replication lag, read-your-writes и session гаранции",
          110,
          "l"
        ],
        [
          "Тест: Репликация и консистентност",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Часовници, версии и ред",
      "goal": "Подреждаш събития без да разчиташ на синхронизиран wall clock.",
      "l": [
        [
          "Wall clock, skew и защо timestamp не е достатъчен lock",
          110,
          "l"
        ],
        [
          "Lamport clocks и happens-before",
          110,
          "l"
        ],
        [
          "Версии на ключове, tombstones и compaction граница",
          110,
          "l"
        ]
      ]
    },
    {
      "t": "Кворуми, лидер и toy consensus",
      "goal": "Записваш и четеш с мнозинство и разбираш границата на опростения протокол.",
      "l": [
        [
          "Quorum N, W, R и защо W+R>N помага",
          110,
          "l"
        ],
        [
          "Term, leader election и split brain граница",
          110,
          "l"
        ],
        [
          "Commit, ack към клиента и durable majority",
          110,
          "l"
        ],
        [
          "Тест: Кворуми, лидер и toy consensus",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Партиции, retry и идемпотентност",
      "goal": "Поддържаш коректност когато мрежата дели клъстера или дублира заявки.",
      "l": [
        [
          "Network partition и CAP като практически избор",
          110,
          "l"
        ],
        [
          "Retry, duplicate delivery и идемпотентен sink",
          110,
          "l"
        ],
        [
          "Anti-entropy, hinted handoff и наваксване на реплика",
          110,
          "l"
        ]
      ]
    },
    {
      "t": "Наблюдение, тестове и toy KV услуга",
      "goal": "Измерваш коректност и ограничения на локалния replicated service.",
      "l": [
        [
          "Детерминистични тестове за разпределени сценарии",
          110,
          "l"
        ],
        [
          "Метрики: lag, quorum failures и false health",
          110,
          "l"
        ],
        [
          "Граници на toy KV и подготовка на финалния проект",
          110,
          "l"
        ],
        [
          "Тест: Наблюдение, тестове и toy KV услуга",
          40,
          "q"
        ],
        [
          "Финален проект: replicated key-value toy service",
          540,
          "p"
        ]
      ]
    }
  ]
};
