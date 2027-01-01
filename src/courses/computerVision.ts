import type { Course } from "../courses";
export const computerVision: Course = {
  "slug": "computer-vision-praktika",
  "name": "Computer Vision: локален класификатор и измерими метрики",
  "cat": "ИИ и анализ",
  "level": "Средно – напреднало ниво",
  "summary": "Специализация по изображения като данни, класически признаци, класификация, detection метрики, leakage в vision datasets, robustness и локален image classifier. Надгражда ML Engineering и не повтаря общия курс по train/validation/test.",
  "outcomes": [
    "Представяш изображение като тензор с shape, dtype и color space",
    "Извличаш прости признаци и обучаваш локален класификатор с ясен baseline",
    "Изчисляваш accuracy, precision/recall, confusion и IoU без скрит leakage",
    "Документираш ограничения, bias и robustness проверки върху synthetic данни"
  ],
  "prereq": [
    "Machine Learning Engineering: от данни до надежден модел",
    "Математика за ИИ"
  ],
  "tools": [
    "Python 3",
    "PPM/PGM фикстури без задължителен OpenCV",
    "локален отчет",
    "synthetic grayscale images"
  ],
  "modules": [
    {
      "t": "Изображения като данни",
      "goal": "Четеш, проверяваш и преобразуваш изображения без да губиш shape и диапазон.",
      "l": [
        [
          "Пиксели, shape, dtype и color space",
          120,
          "l"
        ],
        [
          "Resize, crop и интерполация без скрита деформация",
          120,
          "l"
        ],
        [
          "Хистограма, нормализация и leakage през статистики",
          120,
          "l"
        ]
      ]
    },
    {
      "t": "Класически признаци и филтри",
      "goal": "Извличаш прости пространствени признаци и разбираш какво губят.",
      "l": [
        [
          "Convolution, ядра и граници на изображението",
          120,
          "l"
        ],
        [
          "Прагове, морфология и свързани компоненти",
          120,
          "l"
        ],
        [
          "Глобални признаци: histogram, moments и baseline вектор",
          120,
          "l"
        ],
        [
          "Тест: Класически признаци и филтри",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Класификация и метрики за изображения",
      "goal": "Оценяваш класификатор с baseline, split и ясни грешки.",
      "l": [
        [
          "Класове, labels и stratified split за изображения",
          120,
          "l"
        ],
        [
          "Nearest centroid и сравнение с majority baseline",
          120,
          "l"
        ],
        [
          "Confusion matrix, precision, recall и class imbalance",
          120,
          "l"
        ]
      ]
    },
    {
      "t": "Детекция, локализация и пространствени метрики",
      "goal": "Оценяваш не само класа, а и къде е обектът.",
      "l": [
        [
          "Bounding box, координати и формат на анотация",
          120,
          "l"
        ],
        [
          "IoU, matching и праг за detection hit",
          120,
          "l"
        ],
        [
          "Precision-recall за detection и какво accuracy не вижда",
          120,
          "l"
        ],
        [
          "Тест: Детекция, локализация и пространствени метрики",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Данни, bias и robustness",
      "goal": "Проверяваш произход, shortcut features и устойчивост към контролирани промени.",
      "l": [
        [
          "Произход на изображения, лиценз и забранени лични данни",
          120,
          "l"
        ],
        [
          "Shortcut learning: фон, рамка и воден знак",
          120,
          "l"
        ],
        [
          "Шум, occlusion и контролирана robustness проверка",
          120,
          "l"
        ]
      ]
    },
    {
      "t": "Локален inference, отчет и финален класификатор",
      "goal": "Сглобяваш възпроизводим локален pipeline с метрики и ограничения.",
      "l": [
        [
          "Inference договор: същият resize, features и labels",
          120,
          "l"
        ],
        [
          "Отчет с метрики, грешки и примери за провал",
          120,
          "l"
        ],
        [
          "Подготовка на финалния локален класификатор",
          120,
          "l"
        ],
        [
          "Тест: Локален inference, отчет и финален класификатор",
          40,
          "q"
        ],
        [
          "Финален проект: локален image classifier с метрики",
          600,
          "p"
        ]
      ]
    }
  ]
};
