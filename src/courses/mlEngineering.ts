import type { Course } from "../courses";
export const mlEngineering: Course = {
  "slug": "machine-learning-engineering",
  "name": "Machine Learning Engineering: от данни до надежден модел",
  "cat": "ИИ и анализ",
  "level": "Средно – напреднало ниво",
  "summary": "Практичен курс по данни, leakage, регресия, класификация, feature engineering, метрики, experiment tracking, невронни мрежи, deploy и monitoring.",
  "outcomes": [
    "Разделяш данни коректно и разпознаваш leakage",
    "Обучаваш и оценяваш baseline, regression, classification и tree модели",
    "Избираш метрики според цената на грешките и проверяваш calibration",
    "Създаваш възпроизводим training pipeline с monitoring и rollback"
  ],
  "prereq": [
    "Математика за ИИ",
    "SQL и дизайн на бази данни",
    "Алгоритми и структури от данни"
  ],
  "tools": [
    "Python 3",
    "NumPy и scikit-learn за практиката",
    "Git",
    "CSV фикстури и локален отчет"
  ],
  "modules": [
    {
      "t": "Данни, цели и коректно разделяне",
      "goal": "Проектирайте problem definition и evaluation преди тренировка.",
      "l": [
        [
          "От бизнес въпрос до ML задача",
          130,
          "l"
        ],
        [
          "Train, validation, test и времеви split",
          130,
          "l"
        ],
        [
          "Leakage, duplicates и quality contracts",
          130,
          "l"
        ]
      ]
    },
    {
      "t": "Супервизирано обучение и baseline",
      "goal": "Моделът се сравнява с проста контролна линия, а не само с по-сложен модел.",
      "l": [
        [
          "Linear regression, loss и regularization",
          130,
          "l"
        ],
        [
          "Logistic regression и probability outputs",
          130,
          "l"
        ],
        [
          "Decision trees, random forests и overfitting",
          130,
          "l"
        ],
        [
          "Тест: Супервизирано обучение и baseline",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Features, pipelines и cross-validation",
      "goal": "Избягваш различна обработка на train и inference данни.",
      "l": [
        [
          "Missing values, categorical encoding и scaling",
          130,
          "l"
        ],
        [
          "Feature engineering и времеви прозорци",
          130,
          "l"
        ],
        [
          "Cross-validation, group folds и leakage",
          130,
          "l"
        ]
      ]
    },
    {
      "t": "Метрики, калибрация и решение",
      "goal": "Избираш правилната метрика и показваш статистическа несигурност.",
      "l": [
        [
          "MAE, RMSE, precision, recall и F1",
          130,
          "l"
        ],
        [
          "ROC-AUC, PR-AUC и imbalance",
          130,
          "l"
        ],
        [
          "Probability calibration и uncertainty",
          130,
          "l"
        ],
        [
          "Тест: Метрики, калибрация и решение",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Невронни мрежи и възпроизводими експерименти",
      "goal": "Свързваш градиенти, параметри и документирана експериментална среда.",
      "l": [
        [
          "Neural network basics и backpropagation",
          130,
          "l"
        ],
        [
          "Hyperparameters, experiment logs и seeds",
          130,
          "l"
        ],
        [
          "Baselines, ablations и error analysis",
          130,
          "l"
        ]
      ]
    },
    {
      "t": "Deployment, monitoring и drift",
      "goal": "Публикуваш модел с версии, ограничения и контролирано поведение при отказ.",
      "l": [
        [
          "Inference contract, serialization и rollback",
          130,
          "l"
        ],
        [
          "Data drift, concept drift и monitoring",
          130,
          "l"
        ],
        [
          "Model cards, fairness и governance",
          130,
          "l"
        ],
        [
          "Тест: Deployment, monitoring и drift",
          40,
          "q"
        ],
        [
          "Финален проект: Reproducible ML pipeline с честна evaluation",
          650,
          "p"
        ]
      ]
    }
  ]
};
