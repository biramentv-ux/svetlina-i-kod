import type { Content } from "./types";
export const cloudNativeContent: Content[][] = [
  [
    {
      "s": "Image представлява immutable слоеве с файлове и metadata, а container добавя writable layer и изпълнява процес. Премахването на container не е непременно изтриване на named volume. Таг като latest е подвижен идентификатор, докато digest адресира конкретно съдържание.",
      "k": [
        "Моделираш процеси, namespace изолация и image lifecycle с реални ограничения.",
        "Покажи разликата между ephemeral writable layer и named volume; не публикувай непроверен image и не задавай privileged режим."
      ],
      "t": "Разгледай локален безопасен image и сравни image ID, tag и repo digest. Стартирай и изтрий toy container, потвърди кой слой се запазва и какво става с записаните файлове без volume."
    },
    {
      "s": "PID, mount, user и network namespaces дават изолация на изгледите, а cgroups ограничават CPU и паметта. Контейнерът обикновено споделя kernel на хоста и няма същата изолация като виртуална машина. Rootless режим намалява риска, но не е магическо решение на всички kernel уязвимости.",
      "k": [
        "Моделираш процеси, namespace изолация и image lifecycle с реални ограничения.",
        "Може да обясниш защо --privileged е опасно; всички проверки се извършват само в собствен тестов runtime."
      ],
      "t": "Нарисувай кой компонент отговаря за ограничение на memory, брой процеси и изходяща мрежа. В изолиран toy container включи memory limit и изключен network и провери поведението при невъзможен достъп навън."
    },
    {
      "s": "Named volume и bind mount имат различен жизнен цикъл и security свойства; bind mount може да изложи host filesystem на container. Файлова система в image не е добро място за променливи production данни. Backup на volume трябва да бъде проверен чрез отделен restore.",
      "k": [
        "Моделираш процеси, namespace изолация и image lifecycle с реални ограничения.",
        "Съдържанието оцелява след премахване на container, но явно се отстранява при изтриване на volume; не се мапват лични host директории."
      ],
      "t": "Направи toy container, който пише текст в named volume, изтрий container и провери същия текст с нов процес. После симулирай архив и възстановяване в различен тестов volume."
    }
  ],
  [
    {
      "s": "Нареждането на Dockerfile стъпките влияе на cache reuse; copy на lockfile преди source позволява dependency слоя да се използва повторно. Multi-stage build отделя compile tools от runtime image и намалява повърхността на атака. Pin на base digest прави произхода по-ясен от плаващ tag.",
      "k": [
        "Изграждаш възпроизводима локална среда с минимални привилегии.",
        "Runtime image не включва dev dependencies или Git credentials; build изходът е еднакъв за един и същ commit и база."
      ],
      "t": "Напиши multi-stage Dockerfile за малко статично приложение, използвай lockfile и финален минимален runtime. Измери image size и build duration при първи и повторен build без промени."
    },
    {
      "s": "По подразбиране някои images стартират като root, което не е желателно. Non-root UID, read-only filesystem, no-new-privileges и drop capabilities ограничават последствията от компрометиране. HEALTHCHECK измерва локален сигнал за здраве, но не доказва пълна функционалност.",
      "k": [
        "Изграждаш възпроизводима локална среда с минимални привилегии.",
        "Проверката потвърждава действителния UID и отказ при опит за write извън позволения път; има документ за необходимите capabilities."
      ],
      "t": "Създай toy service без нужда от write в root; стартирай под непривилегирован UID с read-only filesystem и изричен writable tmpfs. Симулирай unhealthy response и виж резултата."
    },
    {
      "s": "Compose описва локални services, volumes и networks; depends_on в най-проста форма указва стартов ред, не гарантира, че база е готова за заявки. Healthcheck и retry/backoff на клиента са различни защити. Service names осигуряват DNS в Compose network, но контейнерите не бива да зависят от твърди IP адреси.",
      "k": [
        "Изграждаш възпроизводима локална среда с минимални привилегии.",
        "Зависимостта не допуска безкраен start loop и app спира предвидимо след timeout; не се използват production secrets."
      ],
      "t": "Проектирайте локален Compose с app и SQLite-backed toy API или фиктивна dependency услуга. Добави healthcheck, memory limits и retries; провери отказ при изключен service."
    },
    {
      "s": "Интерактивен контрол на понятията и разграничаване на коректни от подвеждащи решения.",
      "k": [
        "Изграждаш възпроизводима локална среда с минимални привилегии."
      ],
      "z": [
        [
          "Защо image digest е по-надежден от tag latest?",
          [
            "Digest винаги криптира image",
            "Tag няма име",
            "Digest идентифицира конкретно съдържание, а tag може да се премести",
            "Само latest работи с cache"
          ],
          2
        ],
        [
          "Какво гарантира read-only filesystem?",
          [
            "Винаги изключва интернет",
            "Изключва всички kernel bugs",
            "Премахва нуждата от tests",
            "Забранява записи в съответните монтирани пътища, но не прави app автоматично безопасен"
          ],
          3
        ],
        [
          "Какво не гарантира обикновен depends_on?",
          [
            "Че зависимата услуга е готова за заявки",
            "Че има правилен стартов ред",
            "Че Compose чете YAML",
            "Че service има име"
          ],
          0
        ]
      ]
    }
  ],
  [
    {
      "s": "CI изпълнява еднакви стъпки за всяка промяна: install, validate, test, build. Когато тестовете са отделени от production build, трябва да се запише точният SHA и същият artifact digest. Ако PR е от fork, секрети не трябва да се излагат на непроверени scripts.",
      "k": [
        "Публикуваш само артефакти, които са свързани с конкретния изходен commit.",
        "Failing unit тест предотвратява publish; успешният manifest сочи точно commit, от който е изграден artifact."
      ],
      "t": "Напиши примерен GitHub Actions workflow с permissions contents:read и tests върху Node/Python matrix. Добави artifact manifest с sha и SHA256 checksum, без да пишеш реални credentials."
    },
    {
      "s": "Supply-chain атаките могат да попаднат през package dependencies, action revisions или base images. SBOM описва компоненти, но не е скенер или гаранция за сигурност. Pin на използваните actions към проверен commit SHA и lockfiles намалява непредвидимите промени.",
      "k": [
        "Публикуваш само артефакти, които са свързани с конкретния изходен commit.",
        "Pipeline работи с frozen lockfile; ясно се вижда кои dependencies са променени и няма изпълнение на непроверени постинсталационни scripts."
      ],
      "t": "Направи таблица с tool, версия, digest, източник и лиценз на toy build. Симулирай mismatch на lockfile и покажи как CI трябва да отказва installation."
    },
    {
      "s": "Deployment е промяна в средата, а не само успешен build. Production publish може да изисква approval и права само за конкретен environment. Rollback трябва да е проверена процедура за връщане на предишен immutable artifact; database migration може да я затрудни.",
      "k": [
        "Публикуваш само артефакти, които са свързани с конкретния изходен commit.",
        "Няма publish при missing approval; failure запазва предишния artifact и има ясна процедура за recovery."
      ],
      "t": "Направи deployment state machine за preview, staging и production с approved, rejected и failed transitions. Създай dry-run за rollback към предишен SHA в учебна локална директория."
    }
  ],
  [
    {
      "s": "Pod е най-малката deployable единица в Kubernetes; Deployment controller поддържа желан брой replicas чрез ReplicaSet. Декларативната конфигурация описва desired state, но controller работи асинхронно и rollout може да се провали. Няма гаранция, че всички replicas са healthy само защото YAML е синтактично валиден.",
      "k": [
        "Обясняваш controller reconciliation, workload и мрежовите обекти без да се преструваш на cluster operator.",
        "Readiness отразява реално приложение, а не просто running процес; описваш какво става при container crash."
      ],
      "t": "Създай Deployment YAML със 2 replicas, resource requests, limits и securityContext non-root. Прегледай схемата offline или чрез локален kind cluster, ако е наличен."
    },
    {
      "s": "Kubernetes Service дава стабилен endpoint към динамични pods чрез labels и selectors. Ingress и Gateway API моделират входящия трафик, но изискват реализиращ controller. NetworkPolicy зависи от съвместим CNI plugin и не може да се приема за изпълнена само от наличен YAML.",
      "k": [
        "Обясняваш controller reconciliation, workload и мрежовите обекти без да се преструваш на cluster operator.",
        "Покажи matching labels и selectors и изрично упоменаване, че policy enforcement зависи от CNI."
      ],
      "t": "Нарисувай browser→Gateway→Service→pods и DNS разрешаване вътре в namespace. Добави default-deny network policy и разреши единствено тестов app-to-worker трафик като конфигурация без външен cluster."
    },
    {
      "s": "ConfigMap пази несекретни настройки, Kubernetes Secret е API обект за чувствителни стойности, но Base64 е encoding, не криптиране. RBAC и encryption at rest са важни контроли; достъпът до секрети не бива да е глобален. PersistentVolume и PVC описват storage договор между cluster и приложение.",
      "k": [
        "Обясняваш controller reconciliation, workload и мрежовите обекти без да се преструваш на cluster operator.",
        "В source repo няма token и service account няма права за secrets извън собственото му namespace."
      ],
      "t": "Проектирайте toy deployment с ConfigMap за public options и SecretRef за измислен token, без да качваш стойността. Напиши checklist за RBAC, backup и encryption configuration."
    },
    {
      "s": "Интерактивен контрол на понятията и разграничаване на коректни от подвеждащи решения.",
      "k": [
        "Обясняваш controller reconciliation, workload и мрежовите обекти без да се преструваш на cluster operator."
      ],
      "z": [
        [
          "Какво управлява Deployment controller?",
          [
            "Желания брой работещи replicas на workload",
            "Ръчно всички кабели",
            "Винаги всички database backups",
            "Само DNS registrar"
          ],
          0
        ],
        [
          "Kubernetes Secret по дефиниция криптиран ли е чрез Base64?",
          [
            "Да, криптиран е с AES автоматично от Base64",
            "Не, Base64 е encoding, не криптиране",
            "Само при Docker",
            "Няма никакво API"
          ],
          1
        ],
        [
          "Защо NetworkPolicy YAML може да не е достатъчен?",
          [
            "Понеже няма labels",
            "Защото Kubernetes няма подмрежи",
            "Изпълнението зависи и от съвместим CNI/network implementation",
            "Защото YAML е бинарен"
          ],
          2
        ]
      ]
    }
  ],
  [
    {
      "s": "Logs описват събития, metrics числови тенденции, traces причинно свързват spans между компоненти. Correlation ID трябва да се пренася по веригата, но не е authentication credential. Sensitive headers и лични данни не бива да се записват в telemetry.",
      "k": [
        "Свързваш измерванията с конкретно поведение и ясно формулиран service-level договор.",
        "Има ясни правила за retention и redaction; измерванията могат да се свържат с фиктивен request id."
      ],
      "t": "Добави structured JSON logs и histogram за latency в локална toy service. Направи request ID, който се появява в две симулирани услуги, и провери че пароли не влизат в логовете."
    },
    {
      "s": "Service Level Indicator е конкретна метрика като процент успешни заявки; Objective е желан праг за интервал, а error budget описва допустимите провали. Alert трябва да води до действие, не да се активира при единичен случай. Отделяй latency distribution от средна стойност.",
      "k": [
        "Свързваш измерванията с конкретно поведение и ясно формулиран service-level договор.",
        "Всички формули са приложени към фиктивен dataset и са повторими; няма недоказани обещания за production uptime."
      ],
      "t": "Използвай фиктивен CSV с 1000 заявки и изчисли availability и p95 latency. Определи SLO 99% и оценка на останал budget; симулирай failure spike и alert threshold."
    },
    {
      "s": "Resource requests, CPU и memory limits, replicas и autoscaling реагират на различни bottlenecks. Backups без проверено restore не са план за възстановяване. Chaos drill трябва да бъде ограничен до изолирана тестова среда с възможност за незабавно прекратяване.",
      "k": [
        "Свързваш измерванията с конкретно поведение и ясно формулиран service-level договор.",
        "Отчетът включва ограничение на теста и rollback процедура, а критичен failure води до отказ на release, не до маскиран green статус."
      ],
      "t": "Построй локален сценарий: service crash, загубен configuration файл и запълнен bounded queue; за всеки измери recovery time и success/error резултати. Без производство и без публични endpoints."
    }
  ],
  [
    {
      "s": "Един release е набор от immutable артефакти с източник, версии и checksum, не само указател latest. Provenance manifest свързва git SHA, CI run и artifact digest; компрометирани build credentials изискват отделно разследване. Препоръчва се отделна среда за генериране на production secrets.",
      "k": [
        "Завършваш проект с reproducible build, преглед на опасностите и възстановим deploy.",
        "Manifest и checksum са възпроизводими на еднакъв вход, тестът доказва reject при mutation и има ясно посочени ограничения."
      ],
      "t": "Напиши скрипт, който чете version и git SHA и изчислява SHA256 на toy tar archive. Провери mismatch чрез промяна на един байт и автоматичен failing тест."
    },
    {
      "s": "Canary пренасочва малък дял трафик към нов release, blue-green пази две среди и сменя routing. И двете схеми изискват telemetry и обратимост; миграция на данни често не е лесно обратима. Не прави rollout без критични gates за user journeys.",
      "k": [
        "Завършваш проект с reproducible build, преглед на опасностите и възстановим deploy.",
        "Трафикът се разпределя детерминистично с seed и rollback се активира при конкретен превишен threshold."
      ],
      "t": "Симулирай 1000 фиктивни requests и пренасочи 5%, 25%, 100% към mock версия B. При error rate над праг върни traffic към версия A и документирай stop condition."
    },
    {
      "s": "Runbook трябва да съдържа симптоми, диагностика, действия, owner и безопасен rollback. Postmortem анализира причините и подобренията без обвинения; не може да замени тестове. Крайната цел е намаляване на повторяеми инциденти, не формално попълване на документ.",
      "k": [
        "Завършваш проект с reproducible build, преглед на опасностите и възстановим deploy.",
        "Документът е изпълним от човек без предишен контекст, съдържа линк към конкретен SHA и доказателство за възстановена функция."
      ],
      "t": "Създай runbook за неуспешен deployment на локален toy service с грешен environment variable. Опиши критерии кога се отменя deployment и какво се проверява след възстановяване."
    },
    {
      "s": "Интерактивен контрол на понятията и разграничаване на коректни от подвеждащи решения.",
      "k": [
        "Завършваш проект с reproducible build, преглед на опасностите и възстановим deploy."
      ],
      "z": [
        [
          "Какво е SLO?",
          [
            "Списък с Git тагове",
            "Име на Docker network",
            "Целево ниво на измерим service indicator за определен интервал",
            "Автоматично признат сертификат"
          ],
          2
        ],
        [
          "Защо immutable artifact е важен?",
          [
            "Гарантира нулеви уязвимости",
            "Изключва необходимостта от tests",
            "Няма нужда от source SHA",
            "Позволява точно повторение и проверим rollback"
          ],
          3
        ],
        [
          "Кога трябва да се прекъсне canary rollout?",
          [
            "Когато предварително определен critical error threshold е надвишен",
            "Само при нов цвят на UI",
            "Винаги след първия request",
            "Само при промяна на името на Docker image"
          ],
          0
        ]
      ]
    },
    {
      "s": "Изгради собствен малък API или статично приложение с multistage image, Compose, healthcheck, resource limits и GitHub Actions workflow за test/build/artifact. Добави прозрачен release manifest с exact SHA, контролирана локална canary симулация и rollback runbook. Не са нужни production credentials или платен cloud.",
      "k": [
        "Минимум 20 автоматизирани теста, frozen lockfile, securityContext или непривилегирован runtime, read-only CI token, SBOM inventory, failure-injection сценарии и възстановяване към предишния проверен artifact. Всяка команда за cloud deploy е dry-run.",
        "Финален проект със самостоятелна защита"
      ],
      "t": "Минимум 20 автоматизирани теста, frozen lockfile, securityContext или непривилегирован runtime, read-only CI token, SBOM inventory, failure-injection сценарии и възстановяване към предишния проверен artifact. Всяка команда за cloud deploy е dry-run."
    }
  ]
];
