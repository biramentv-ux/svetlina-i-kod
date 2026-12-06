import type { Content } from "./types";
export const mlEngineeringContent: Content[][] = [
  [
    {
      "s": "Преди избор на модел определи prediction target, единица на наблюдение, времеви прозорец и допустимите features при момента на предсказване. Регресията прогнозира числова величина, класификацията категория, а ranking подредба. Label quality и base rate често са по-важни от сложността на архитектурата.",
      "k": [
        "Проектирайте problem definition и evaluation преди тренировка.",
        "Покажи явна baseline метрика и dataset schema; всяко поле има timestamp и обосновка дали е известно по време на inference."
      ],
      "t": "На фиктивен CSV с course sessions дефинирай target: завършване на урок в рамките на следващите седем дни. Отбележи кои колони са достъпни преди прогнозата и кои са post-outcome leakage."
    },
    {
      "s": "Train наборът се използва за fitting, validation за избор на hyperparameters, а test остава отделен до финално оценяване. При времеви данни random split може да пропусне production drift или да пропусне информация от бъдещето. При един потребител с множество редове group split може да е необходим.",
      "k": [
        "Проектирайте problem definition и evaluation преди тренировка.",
        "Няма бъдещи редове в training fold; отчетът посочва кога group split е необходим и кога размерът на test е твърде малък."
      ],
      "t": "Раздели фиктивни events по време на train преди 1 август, validation до 1 септември и test след това. Сравни с random split и преброй дублираните learner IDs между наборите."
    },
    {
      "s": "Target leakage възниква, когато feature съдържа информация от резултата или бъдещето. Дубликати между train/test могат да направят метриките нереалистично високи. Data contracts описват тип, диапазон, missingness, уникалност и допустим дял на отклонения.",
      "k": [
        "Проектирайте problem definition и evaluation преди тренировка.",
        "Демонстрирай, че контролиран leak повишава оценката фалшиво; checker улавя leak преди обучение."
      ],
      "t": "Създай synthetic dataset с дублирани ID и колона completed_at като бъдеща информация. Напиши checker, който отхвърля duplicate IDs, бъдещи timestamps и липса на задължителни колони."
    }
  ],
  [
    {
      "s": "Линейната регресия предсказва претеглена сума на features и минимизира избрана loss като MSE. Large coefficients и correlated features могат да влошат устойчивостта; Ridge добавя L2 penalty. Положителен training R² не означава, че моделът генерализира.",
      "k": [
        "Моделът се сравнява с проста контролна линия, а не само с по-сложен модел.",
        "Нито един параметър на normalizer не е fitted върху test; отчетът сравнява baseline и модел върху същия test."
      ],
      "t": "Генерирай синтетични точки y=3x+2+noise с фиксиран seed, fit-вай LinearRegression и Ridge, сравни test MAE и residual графика. Добави baseline с константа средната train стойност."
    },
    {
      "s": "Logistic regression моделира log-odds и връща вероятност след sigmoid, но calibration и класови баланси не са гарантирани. Threshold 0.5 е решение, което може да не е оптимално при различна цена на грешките. Изчислявай метрики върху out-of-sample предсказвания.",
      "k": [
        "Моделът се сравнява с проста контролна линия, а не само с по-сложен модел.",
        "Посочи confusion matrix и промяната в precision и recall; не избирай threshold по test labels."
      ],
      "t": "Генерирай фиктивна двукласова задача с imbalance 10:1, обучи logistic regression и сравни 0.5 threshold с threshold по зададена цена на false negatives."
    },
    {
      "s": "Decision tree разделя feature space на правила и лесно пренастройва training data. Random forest намалява variance чрез ансамбъл от дървета, но пак може да страда от leakage и dataset shift. Depth, min_samples_leaf и различни seeds трябва да се оценяват само на validation.",
      "k": [
        "Моделът се сравнява с проста контролна линия, а не само с по-сложен модел.",
        "Има съпоставка с baseline и confidence interval или поне отчет за variation при seeds; test не служи за tuning."
      ],
      "t": "Обучи DecisionTreeClassifier със max_depth 1, 4 и без лимит, после RandomForest върху същия split. Сравни train vs validation accuracy и изведи таблица с hyperparameters."
    },
    {
      "s": "Интерактивен контрол на понятията и разграничаване на коректни от подвеждащи решения.",
      "k": [
        "Моделът се сравнява с проста контролна линия, а не само с по-сложен модел."
      ],
      "z": [
        [
          "Защо random split може да е грешен при времеви събития?",
          [
            "Винаги е по-бавен от temporal split",
            "Не позволява train subset",
            "Може да внесе информация от бъдещето и да скрие drift",
            "Изисква GPU"
          ],
          2
        ],
        [
          "Къде се избира оптимален threshold?",
          [
            "По финалния test с многократни проби",
            "Произволно от README",
            "Винаги точно 0.5",
            "По validation и цените на грешките, не по final test"
          ],
          3
        ],
        [
          "Какво доказва висока train accuracy?",
          [
            "Добро напасване към train, но не задължително генерализация",
            "Пълна липса на data leakage",
            "Нулев production drift",
            "Гаранция за безопасен deployment"
          ],
          0
        ]
      ]
    }
  ],
  [
    {
      "s": "Missing values могат да са информативни, но имputation трябва да се учи само на train данни. One-hot encoding превръща категории в показатели, а scaling влияе на distance-based и regularized models. Feature preprocessing трябва да е част от pipeline и да има поведение за unknown categories.",
      "k": [
        "Избягваш различна обработка на train и inference данни.",
        "Няма fit на трансформаторите върху validation/test, няма NaN в изхода и unknown categories не crash-ват."
      ],
      "t": "Изгради ColumnTransformer с SimpleImputer, StandardScaler и OneHotEncoder(handle_unknown='ignore'). Обучи само върху training fold и провери inference върху непозната категория."
    },
    {
      "s": "Feature като активност през последните седем дни изисква точен reference timestamp, иначе може да изтече бъдеща информация. Aggregations на user history трябва да използват само минали събития. Разликата между population statistics и user features може да предизвика group leakage.",
      "k": [
        "Избягваш различна обработка на train и inference данни.",
        "Първото събитие има count=0; промяна на бъдещ ред не променя минали features; прозорецът има ясна крайна граница."
      ],
      "t": "За 10 фиктивни обучаеми създай rolling 7-day count, който изключва текущото събитие и всяко бъдещо. Напиши unit тест върху ръчно зададени timestamps."
    },
    {
      "s": "K-fold оценката намалява зависимостта от един split, но при зависими редове KFold може да наруши независимостта. GroupKFold пази групи, TimeSeriesSplit спазва време при подходяща задача. Изборът на model family по CV също е част от tuning и не трябва да използва test labels.",
      "k": [
        "Избягваш различна обработка на train и inference данни.",
        "Всеки learner ID се появява в точно една от train/validation части за отделен fold; данни не се копират между folds."
      ],
      "t": "Измери validation performance на еднакъв pipeline с 5-fold и GroupKFold върху synthetic users. Сравни разликата и обясни коя оценка е реалистична за нов обучаем."
    }
  ],
  [
    {
      "s": "MAE наказва линейно абсолютните грешки, RMSE по-силно големите грешки. Precision показва каква част от положителните предсказвания са верни, recall каква част от действителните положителни са намерени. F1 обобщава две метрики, но скрива разхода от грешките.",
      "k": [
        "Избираш правилната метрика и показваш статистическа несигурност.",
        "Коректно обработваш деление на нула, празен dataset и различна дължина; обясняваш кога предпочиташ precision пред recall."
      ],
      "t": "Напиши функции за MAE, RMSE и confusion matrix без библиотеки, провери с известни малки вектори и след това сравни с sklearn.metrics за синтетични данни."
    },
    {
      "s": "ROC-AUC оценява ranking на положителни срещу отрицателни случаи, но при силен imbalance PR-AUC често е по-информативен за прецизност на редки класове. Метрики с различен base rate не се сравняват директно без контекст. Стабилна оценка изисква достатъчно положителни случаи.",
      "k": [
        "Избираш правилната метрика и показваш статистическа несигурност.",
        "Отчетът посочва броя positives, броя samples и confidence на резултата; няма сравнение без еднакви условия."
      ],
      "t": "Генерирай dataset с positive rate 1% и 30%, запази ranking модела и изчисли ROC-AUC и Average Precision. Обясни защо PR baseline се мени с prevalence."
    },
    {
      "s": "Добър ranking не гарантира, че предсказаните вероятности отразяват реалната честота. Calibration curve и Brier score измерват различни аспекти на probability quality. Погрешно калибриран модел може да доведе до лоши решения дори при висок ROC-AUC.",
      "k": [
        "Избираш правилната метрика и показваш статистическа несигурност.",
        "Всеки bin има count и confidence, report не прикрива sparse bins и calibration не се обучава върху final test."
      ],
      "t": "Раздели validation predictions по вероятностни bin-ове и сравни mean predicted probability с observed fraction. Изчисли Brier score и опиши къде calibration curve е нестабилна за малък bin."
    },
    {
      "s": "Интерактивен контрол на понятията и разграничаване на коректни от подвеждащи решения.",
      "k": [
        "Избираш правилната метрика и показваш статистическа несигурност."
      ],
      "z": [
        [
          "Коя метрика наказва по-силно големите грешки?",
          [
            "RMSE в сравнение с MAE",
            "Accuracy само за класификация",
            "Precision винаги",
            "Всяка метрика е еднаква"
          ],
          0
        ],
        [
          "Защо PR-AUC често е полезна при редки положителни случаи?",
          [
            "Защото винаги е по-висока от ROC-AUC",
            "Показва tradeoff между precision и recall при imbalance",
            "Изисква по-малък dataset",
            "Не зависи от base rate"
          ],
          1
        ],
        [
          "Какво оценява Brier score?",
          [
            "Време за обучение",
            "Брой слоеве",
            "Квадратична грешка на прогнозните вероятности спрямо изходите",
            "Скорост на GPU"
          ],
          2
        ]
      ]
    }
  ],
  [
    {
      "s": "Невронната мрежа композиционно прилага линейни трансформации и нелинейни активации. Backpropagation изчислява gradient чрез chain rule, а optimizer обновява параметрите. Изборът на learning rate може да доведе до diverging loss, независимо колко широк е моделът.",
      "k": [
        "Свързваш градиенти, параметри и документирана експериментална среда.",
        "Численият градиент съвпада с аналитичния в разумен tolerance, loss след няколко стъпки е отчетен без скриване на failed run."
      ],
      "t": "Изгради NumPy мрежа с един скрит слой за XOR и сравни gradient на един параметър с finite differences. Тествай две learning rate стойности на фиксиран seed."
    },
    {
      "s": "Случайният seed контролира част от шума, но хардуер, библиотеки и nondeterministic kernels могат да повлияят на повторяемостта. Добър experiment log пази split, dataset version, model parameters, metrics, git SHA и environment. Hyperparameter tuning е многократно сравняване и може да overfit-не validation set.",
      "k": [
        "Свързваш градиенти, параметри и документирана експериментална среда.",
        "Отчетът проследява всяка метрика към конкретни данни и код, а non-determinism е документирана, ако се появи."
      ],
      "t": "Напиши локален JSONL tracker с run_id, seed, train hash, git SHA, hyperparameters и validation metrics. Повтори два runs и изведи diff без реални облачни услуги."
    },
    {
      "s": "Ablation study премахва компонент, за да покаже дали той наистина допринася; едно сравнение без еднакъв split и seed е слабо доказателство. Error analysis групира провалите по feature, времеви период или подгрупа с достатъчно данни. Не докладвай само best run без variability.",
      "k": [
        "Свързваш градиенти, параметри и документирана експериментална среда.",
        "Показани са worst/median/best, confusion matrix и поне една реална причина за грешка; без претенции за предимство без съпоставима база."
      ],
      "t": "Сравни constant baseline, logistic regression и tree model на идентичен validation split. Изключи един feature и измери промяната при минимум три seeds."
    }
  ],
  [
    {
      "s": "Inference service трябва да валидира входа и да има версия на schema, model artifact и dependencies. Pickle е опасен за зареждане от недоверени източници; използвай контролирани артефакти и verify checksum. Rollback е избор на проверен предишен модел, без да се губи информация за заявките.",
      "k": [
        "Публикуваш модел с версии, ограничения и контролирано поведение при отказ.",
        "Невалиден вход се отказва с ясен код, моделът е обвързан с training metadata, а rollback не променя training данните."
      ],
      "t": "Създай локален predict(raw), който валидира 5 числови и 2 категорийни fields преди pipeline. Откажи malformed JSON и запиши model version без чувствителен payload."
    },
    {
      "s": "Data drift е промяна в разпределението на входовете, concept drift промяна на зависимостта между features и target. Мониторингът може да използва статистики, schema errors и delayed labels, но алармата не доказва защо моделът се е влошил. Retaining full user inputs може да е неприемливо.",
      "k": [
        "Публикуваш модел с версии, ограничения и контролирано поведение при отказ.",
        "Докладът отличава schema violation от statistical drift и от measured performance; telemetry не съдържа реални лични данни."
      ],
      "t": "Създай два синтетични времеви периода с различен feature mean и изчисли Population Stability Index с защитена обработка на нулеви bins. Симулирай delayed labels и degradation в precision."
    },
    {
      "s": "Model card описва предназначение, training данни, метрики, known limitations и забранени употреби. Fairness оценка се прави само със законно и етично използвани данни и достатъчно представителни групи. Без мониторинг на live behavior тренировъчната оценка е непълна.",
      "k": [
        "Публикуваш модел с версии, ограничения и контролирано поведение при отказ.",
        "Документът не твърди валидност извън тестовите данни и не предлага автоматизирани високорискови решения без човешки контрол."
      ],
      "t": "Напиши model card за локален учебен classifier със synthetic inputs: data origin, splits, MAE/F1, baseline, false positives, ограничения и rollback plan. Добави risk register за чувствителни решения."
    },
    {
      "s": "Интерактивен контрол на понятията и разграничаване на коректни от подвеждащи решения.",
      "k": [
        "Публикуваш модел с версии, ограничения и контролирано поведение при отказ."
      ],
      "z": [
        [
          "Защо model serialization от недоверен източник е опасна?",
          [
            "Защото всяко CSV е бинарно",
            "Защото всички модели са онлайн",
            "Някои формати като pickle могат да изпълнят код при зареждане",
            "Само заради размера на файла"
          ],
          2
        ],
        [
          "Каква е разликата между data и concept drift?",
          [
            "Двата термина са синоними",
            "Data drift означава нов Git branch",
            "Concept drift е само hardware failure",
            "Промяна във входното разпределение срещу промяна в зависимостта от target"
          ],
          3
        ],
        [
          "Какво не трябва да се твърди след само един green validation run?",
          [
            "Че моделът е надежден за всички production условия",
            "Че тестът е изпълнен",
            "Че baseline е измерена",
            "Че е записан seed"
          ],
          0
        ]
      ]
    },
    {
      "s": "Изгради end-to-end система върху публичен или изцяло синтетичен dataset: schema validation, train/validation/test разделяне, baseline, два model family кандидата, cross-validation, calibration и versioned local inference. Добави experiment log, model card и мониторинг на artificial drift.",
      "k": [
        "Поне 25 автоматизирани теста за schema, leakage, split, metrics и failure paths; сравнение при три seeds, exact dataset version и git SHA, отчет за class imbalance и runtime ограничения. Не използвай реални потребителски данни или високорискови решения.",
        "Финален проект със самостоятелна защита"
      ],
      "t": "Поне 25 автоматизирани теста за schema, leakage, split, metrics и failure paths; сравнение при три seeds, exact dataset version и git SHA, отчет за class imbalance и runtime ограничения. Не използвай реални потребителски данни или високорискови решения."
    }
  ]
];
