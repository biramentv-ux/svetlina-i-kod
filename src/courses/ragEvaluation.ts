import type { Course } from "../courses";
export const ragEvaluation: Course = {
  "slug": "rag-agent-evaluation",
  "name": "RAG, AI агенти и Evaluation Engineering",
  "cat": "ИИ и анализ",
  "level": "Средно – напреднало ниво",
  "summary": "Практично изграждане на локален RAG, от chunking и embeddings до retrieval, reranking, инструментални разрешения, автоматизирани evaluation datasets и защита от prompt injection.",
  "outcomes": [
    "Разделяш документи и версии с измерими критерии",
    "Сравняваш lexical, dense и hybrid retrieval",
    "Изграждаш агент с ограничени инструменти и ясно управление на състоянието",
    "Оценяваш retrieval, grounding, injection risk и latency с отделен test set"
  ],
  "prereq": [
    "ИИ агенти и автоматизация",
    "SQL и дизайн на бази данни",
    "Git, testing и професионален workflow"
  ],
  "tools": [
    "Python 3",
    "SQLite FTS5 или локален search index",
    "Локални текстови документи",
    "Опционален локален embedding модел"
  ],
  "modules": [
    {
      "t": "Документи, парсъри и качество на знанието",
      "goal": "Подготвяш възпроизводим корпус, без да смесваш право за достъп и право за повторна употреба.",
      "l": [
        [
          "Corpus boundaries, provenance и license policy",
          95,
          "l"
        ],
        [
          "Text extraction и malformed documents",
          95,
          "l"
        ],
        [
          "Chunking, overlap и versioning",
          95,
          "l"
        ]
      ]
    },
    {
      "t": "Lexical и semantic retrieval",
      "goal": "Измерваш retrieval независимо от това как добре LLM пише отговори.",
      "l": [
        [
          "BM25, inverted index и FTS",
          95,
          "l"
        ],
        [
          "Embeddings, cosine similarity и normalization",
          95,
          "l"
        ],
        [
          "Hybrid retrieval, reciprocal rank fusion и filters",
          95,
          "l"
        ],
        [
          "Тест: Lexical и semantic retrieval",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Контекст, reranking и grounded generation",
      "goal": "Свързваш отговора с проверима информация и право на отказ.",
      "l": [
        [
          "Reranking и top-k selection",
          95,
          "l"
        ],
        [
          "Grounded answers, citation IDs и abstention",
          95,
          "l"
        ],
        [
          "Structured outputs и schema validation",
          95,
          "l"
        ]
      ]
    },
    {
      "t": "Агенти, инструменти и управление на състояние",
      "goal": "Строиш агентна схема с измерими права, trace и stop conditions.",
      "l": [
        [
          "Agent loop, planning и termination",
          95,
          "l"
        ],
        [
          "Permissions, tool allowlists и човешко одобрение",
          95,
          "l"
        ],
        [
          "State, memory и trace logging",
          95,
          "l"
        ],
        [
          "Тест: Агенти, инструменти и управление на състояние",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Evaluation, атаки и regression gates",
      "goal": "Измерваш retrieval и generated answers отделно и съхраняваш независим test set.",
      "l": [
        [
          "Golden dataset, query labels и leakage",
          95,
          "l"
        ],
        [
          "Recall@k, MRR, nDCG и faithfulness",
          95,
          "l"
        ],
        [
          "Prompt injection и data-vs-instruction boundary",
          95,
          "l"
        ]
      ]
    },
    {
      "t": "Производителност и оперативна поддръжка",
      "goal": "Определяш цена, латентност и граници на достоверността на RAG в реална система.",
      "l": [
        [
          "Latency budget, token budget и кеширане",
          95,
          "l"
        ],
        [
          "Offline models, privacy и license compatibility",
          95,
          "l"
        ],
        [
          "Regression harness, monitoring и release gates",
          95,
          "l"
        ],
        [
          "Тест: Производителност и оперативна поддръжка",
          40,
          "q"
        ],
        [
          "Финален проект: безопасен локален RAG със golden evaluation",
          460,
          "p"
        ]
      ]
    }
  ]
};
