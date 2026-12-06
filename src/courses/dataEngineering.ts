import type { Course } from "../courses";
export const dataEngineering: Course = {
  "slug": "data-engineering-pipelines",
  "name": "Data Engineering: надеждни офлайн тръбопроводи",
  "cat": "Софтуер",
  "level": "Средно – напреднало ниво",
  "summary": "Практичен курс по CSV/JSON/Parquet, schemas, ingestion, ETL/ELT, data contracts, batch и streaming, оркестрация, lineage и аналитични проверки.",
  "outcomes": [
    "Разпознаваш grain, keys, duplicates и schema drift",
    "Изграждаш идемпотентен ingest с retry и checkpoint",
    "Валидираш трансформации, joins и агрегати",
    "Проследяваш lineage, versions и quality regressions при batch и streaming"
  ],
  "prereq": [
    "SQL и дизайн на бази данни",
    "Git, testing и професионален workflow",
    "Python основи"
  ],
  "tools": [
    "Python 3",
    "SQLite",
    "CSV/JSON fixtures",
    "Parquet чрез pyarrow по желание",
    "GitHub Actions"
  ],
  "modules": [
    {
      "t": "Формати, схеми и граници на данни",
      "goal": "Избираш правилен формат и доказваш какво точно представлява един ред.",
      "l": [
        [
          "CSV, JSON, NDJSON и Parquet",
          105,
          "l"
        ],
        [
          "Grain, keys и schema constraints",
          105,
          "l"
        ],
        [
          "Schema evolution и backward compatibility",
          105,
          "l"
        ]
      ]
    },
    {
      "t": "Ingestion и възпроизводимост",
      "goal": "Изграждаш pipeline, който е безопасен при повторно изпълнение и частичен отказ.",
      "l": [
        [
          "Extract, validation и quarantine",
          105,
          "l"
        ],
        [
          "Idempotency keys, upsert и checkpoints",
          105,
          "l"
        ],
        [
          "Incremental loads и watermark",
          105,
          "l"
        ],
        [
          "Тест: Ingestion и възпроизводимост",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "ETL, ELT и трансформации",
      "goal": "Поддържаш ясни зависимости и проверими аналитични таблици.",
      "l": [
        [
          "Extract-Transform-Load срещу ELT",
          105,
          "l"
        ],
        [
          "Dimensions, facts и star schema",
          105,
          "l"
        ],
        [
          "Joins, NULLs и аналитична коректност",
          105,
          "l"
        ]
      ]
    },
    {
      "t": "Batch, streaming и backpressure",
      "goal": "Обясняваш ред, повторения и state при непрекъснат поток.",
      "l": [
        [
          "Batch windows и replay",
          105,
          "l"
        ],
        [
          "Event time, processing time и late arrivals",
          105,
          "l"
        ],
        [
          "Queues, backpressure и delivery semantics",
          105,
          "l"
        ],
        [
          "Тест: Batch, streaming и backpressure",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Оркестрация, lineage и data quality",
      "goal": "Построяваш проверим DAG от зависимости и локализираш дефекта.",
      "l": [
        [
          "DAG orchestration и dependency graph",
          105,
          "l"
        ],
        [
          "Data lineage, provenance и reproducibility",
          105,
          "l"
        ],
        [
          "Data quality dimensions и regression gates",
          105,
          "l"
        ]
      ]
    },
    {
      "t": "Analytics, безопасност и производствена поддръжка",
      "goal": "Публикуваш прозрачни метрики без да губиш управлението на данните.",
      "l": [
        [
          "Analytical SQL и metric contracts",
          105,
          "l"
        ],
        [
          "Privacy, minimization и retention",
          105,
          "l"
        ],
        [
          "Observability, failure recovery и cost budgets",
          105,
          "l"
        ],
        [
          "Тест: Analytics, безопасност и производствена поддръжка",
          40,
          "q"
        ],
        [
          "Финален проект: Offline Analytics Pipeline за академия",
          520,
          "p"
        ]
      ]
    }
  ]
};
