import type { Content } from "./types";
export const reactProductionContent: Content[][] = [
  [
    {
      "s": "TypeScript проверява статично, но не валидира входа по време на изпълнение. unknown изисква narrowing преди достъп, за разлика от any, който прескача проверките. strict режим открива null и недопустими операции по-рано.",
      "k": [
        "Използваш типовете за договори и обработваш непознат вход безопасно.",
        "Функцията връща типизиран резултат или контролирана грешка, без type assertions, които само замаскират проблем."
      ],
      "t": "Създай тип Lesson с id, title и duration. Напиши parseLesson(raw: unknown) с runtime проверки за всяко поле и тествай невалиден JSON и липсващ id."
    },
    {
      "s": "Discriminated union моделира варианти чрез общо поле kind или status. Exhaustive switch с never гарантира, че добавянето на нов вариант се вижда при compile. Boolean флагове за едно състояние могат да позволят невъзможни комбинации като loading и error едновременно.",
      "k": [
        "Използваш типовете за договори и обработваш непознат вход безопасно.",
        "Няма невъзможни комбинации от флагове; default branch използва never за изчерпателност."
      ],
      "t": "Моделирай LessonLoadState с idle, loading, success и error. Напиши renderState(state) и добави пети вариант, за да видиш compile сигнал при пропуснат switch."
    },
    {
      "s": "Generic T позволява една логика за различни данни, без да губиш типове; Partial, Pick и Readonly моделират операции, но не правят runtime обекта immutable. Избягвай generic API, което е по-трудно от две ясни функции.",
      "k": [
        "Използваш типовете за договори и обработваш непознат вход безопасно.",
        "При грешен ключ TypeScript сигнализира, а runtime validator отказва невалиден payload."
      ],
      "t": "Напиши typed repository interface getById<T> и тип UpdateLesson с Pick и Partial. Покажи защо API отговор трябва да минава validation независимо от дефиницията на T."
    },
    {
      "s": "TypeScript настройките определят колко грешки може да пропусне компилаторът. strict включва група проверки, noUncheckedIndexedAccess разкрива потенциални undefined стойности. Path alias изисква bundler/runtime поддръжка, не само настройка в tsconfig.",
      "k": [
        "Използваш типовете за договори и обработваш непознат вход безопасно.",
        "tsc --noEmit минава, а промяната не скрива проблем със заобикаляне на проверките."
      ],
      "t": "Активирай strict и noUncheckedIndexedAccess в малък проект; поправи пет умишлени TypeScript грешки без any и без необоснован non-null assertion."
    }
  ],
  [
    {
      "s": "React компонентите са функции, които описват UI от props и state. Key трябва да е стабилен identity за списък; array index е опасен при пренареждане и промяна на локално състояние. Component composition е предпочитана пред дълбока prop конфигурация.",
      "k": [
        "Управляваш еднопосочен поток от данни и локални state граници.",
        "Няма duplicate keys и няма състояние, прехвърлено между карти след reorder."
      ],
      "t": "Построй CourseCard, LessonBadge и CourseList. Използвай stable slug за key, сортирай списъка и докажи, че отметките остават към правилния курс."
    },
    {
      "s": "State е snapshot за конкретен render; setState не променя текущата променлива синхронно. Derived value като completedCount се изчислява от source state, а не се копира в отделен useState без причина. Масивите и обектите се обновяват с нова референция.",
      "k": [
        "Управляваш еднопосочен поток от данни и локални state граници.",
        "Броячът винаги съответства на избраните уроци; React state се обновява иммутабилно."
      ],
      "t": "Напиши список с checkbox за завършени уроци и derived completedCount. Добави функционален update, който работи при два бързи клика, без мутация на Set в място."
    },
    {
      "s": "Effect служи за синхронизация с външна система, например event listener или browser API. Не го използвай за изчисляване на стойност от props или за реакция, която принадлежи на click handler. Cleanup трябва да премахва listener и да прекратява request, когато е нужно.",
      "k": [
        "Управляваш еднопосочен поток от данни и локални state граници.",
        "Няма render loops и stale state; effect се използва само за външна система."
      ],
      "t": "Преобразувай компонент с effect за изчисление на филтриран списък към derived value. Добави отделен effect за document.title със стабилни dependencies и cleanup за DOM event."
    },
    {
      "s": "useRef пази mutable стойност без re-render и служи за DOM access и интеграция с външни API. Custom hook извлича повторяемо поведение, а не прави стойностите глобални. Не чети или не присвоявай ref.current по време на render без доказано безопасен модел.",
      "k": [
        "Управляваш еднопосочен поток от данни и локални state граници.",
        "Хукът работи при storage failure, няма stale listener и остава функционален при React Strict Mode."
      ],
      "t": "Създай useLocalPreference(key,defaultValue) с guard срещу disabled storage и event handling. Добави controlled focus върху search field чрез ref и keyboard-only достъп."
    },
    {
      "s": "Самостоятелна проверка на основните понятия от модула.",
      "k": [
        "Управляваш еднопосочен поток от данни и локални state граници."
      ],
      "z": [
        [
          "Защо key трябва да е стабилен?",
          [
            "За правилна идентичност на реда при reorder",
            "Само за визуална анимация",
            "За автоматична авторизация",
            "За да изключи TypeScript"
          ],
          0
        ],
        [
          "Кога useEffect е нужен?",
          [
            "За всеки click handler",
            "За синхронизация с външна система",
            "За всяка derived стойност",
            "За всяко изчисление по време на render"
          ],
          1
        ],
        [
          "Защо не се мутирa React state директно?",
          [
            "Защото JavaScript няма обекти",
            "За да избегнем unit tests",
            "Нова референция помага на React да види промяната и пази snapshot семантика",
            "За да е по-бавен кодът"
          ],
          2
        ]
      ]
    }
  ],
  [
    {
      "s": "Controlled input получава value от state и onChange го обновява. Валидацията трябва да дава конкретни съобщения и да се изпълнява и на доверен сървър, когато има такъв. HTML input types подобряват UX, но не са security гаранция.",
      "k": [
        "Изграждаш UI, който работи с клавиатура и помощни технологии.",
        "Фокусът отива към първата грешка, label е свързан с input и съобщението е полезно без цветова зависимост."
      ],
      "t": "Изгради форма за нов курс с title, estimatedHours и category. Покажи inline error и aria-describedby; тествай празно заглавие, 0 часа и над 1000 часа."
    },
    {
      "s": "button е за действие, a е за навигация; clickable div губи семантика и keyboard поведение. Heading hierarchy, видим фокус, достатъчен контраст и accessible name правят интерфейса използваем. Анимацията трябва да уважава prefers-reduced-motion.",
      "k": [
        "Изграждаш UI, който работи с клавиатура и помощни технологии.",
        "Всички действия могат да се изпълнят без мишка; status не се предава само чрез цвят."
      ],
      "t": "Провери catalog screen само с Tab, Enter и Escape, добави skip link и aria-live за успешно записване. Измери фокусната последователност и цветния контраст на три компонента."
    },
    {
      "s": "Client-side routing трябва да пази back/forward историята и да разпознава невалидни адреси. Hash routing работи на статичен хостинг без server rewrite, но има компромиси за SEO. Не сменяй вече публикувани course slugs без migration.",
      "k": [
        "Изграждаш UI, който работи с клавиатура и помощни технологии.",
        "Презареждането на директна hash връзка работи; URL на стар урок не се чупи при добавяне на нов курс."
      ],
      "t": "Реализирай малък hash router с home, course/:slug и lesson/:id. Добави not-found screen, browser back и bookmarks и сравни с library-based routing подход."
    },
    {
      "s": "Диалогът трябва да задържа фокуса в себе си, да има име и да връща фокуса след затваряне. Native dialog.showModal предоставя много нужни механизми, но все пак се тества. Dropdown и modal не са едно и също; ролите ARIA не заместват keyboard логика.",
      "k": [
        "Изграждаш UI, който работи с клавиатура и помощни технологии.",
        "Няма keyboard trap извън модала и няма изтриване при случайно Escape; тестът включва screen reader name."
      ],
      "t": "Създай confirm modal за изтриване на локален progress с два бутона. Провери Tab, Shift+Tab, Escape, initial focus и възстановяване на фокуса след затваряне."
    }
  ],
  [
    {
      "s": "fetch отхвърля при network грешка, но HTTP 404/500 не са Promise rejection; провери response.ok. AbortController може да спре остаряла заявка; при unmount cleanup предотвратява обновяване от стар request. Показвай loading, error и success като отделни състояния.",
      "k": [
        "Обработваш бавни, невалидни и отменени отговори без memory leaks.",
        "Няма stale responses при бърза смяна на филтър и няма безкраен loading screen."
      ],
      "t": "Създай локален mock API за курсове с три режима: 200, 404 и delay. Използвай AbortController и покажи retry бутон, който не удвоява заявките."
    },
    {
      "s": "Кешът намалява заявки, но трябва да има стратегия за invalidation. Optimistic update подобрява UX, но при server отказ връща предишното състояние. Query libraries автоматизират част от това, но не заменят правилен contract и permissions.",
      "k": [
        "Обработваш бавни, невалидни и отменени отговори без memory leaks.",
        "При 409 конфликт показваш ясно съобщение и UI остава консистентен със source of truth."
      ],
      "t": "Симулирай локално marking a lesson complete с optimistic update, контролирано failure и rollback. Определи stale time и invalidation след успешна промяна."
    },
    {
      "s": "TypeScript не проверява JSON от мрежата; валидирай структура, типове, дължини и липсващи полета при границата. При еволюция на API backward compatible fields са по-безопасни от внезапно премахване. Schema drift трябва да дава предвидима грешка, не crash.",
      "k": [
        "Обработваш бавни, невалидни и отменени отговори без memory leaks.",
        "Невалидният payload се отказва с конкретна грешка; няма необоснован type assertion към unknown."
      ],
      "t": "Напиши parser за списък от Lesson DTOs и тестове за array вместо object, липсващо title и неочакван string за progress. Сравни Zod или ръчен type guard като алтернативи."
    },
    {
      "s": "localStorage е синхронен и ограничен, а IndexedDB е подходящ за по-големи структурирани данни. Offline first не означава автоматично синхронизиран cloud. При schema upgrade трябва да се запазят старите progress keys и JSON backups.",
      "k": [
        "Обработваш бавни, невалидни и отменени отговори без memory leaks.",
        "При недостъпно storage UI остава използваем; архивът запазва данните и има валидирана версия."
      ],
      "t": "Напиши компонент за локален progress със storage failure fallback и export/import JSON. Създай migration тест за стар архив и проверка на невалидни данни без изтриване на предишния state."
    },
    {
      "s": "Самостоятелна проверка на основните понятия от модула.",
      "k": [
        "Обработваш бавни, невалидни и отменени отговори без memory leaks."
      ],
      "z": [
        [
          "fetch reject-ва ли при HTTP 404?",
          [
            "Само за JSON",
            "Само на мобилен браузър",
            "Не, проверява се response.ok",
            "Да, винаги"
          ],
          2
        ],
        [
          "Защо validation след fetch е задължителна?",
          [
            "Защото React няма props",
            "За да се изключи CSS",
            "За да се премахне кешът",
            "TypeScript не проверява JSON по време на изпълнение"
          ],
          3
        ],
        [
          "Какво изисква optimistic update при отказ?",
          [
            "Rollback или reconcile с източника на истина",
            "Изтриване на тестовете",
            "Презареждане на всички курсове",
            "Промяна на Git history"
          ],
          0
        ]
      ]
    }
  ],
  [
    {
      "s": "Тестовете на UI трябва да симулират действия на потребителя, а не да проверяват вътрешни state детайли. React Testing Library и user-event са примерен подход; за чисти функции Node test runner е достатъчен. Предпочитай queries по role и label.",
      "k": [
        "Мериш качество, а не визуална сложност.",
        "Тестът различава disabled, loading и empty state; няма зависимост от CSS класовете."
      ],
      "t": "Тествай CourseCard и филтър за completed с keyboard navigation и aria role selectors. Направи mock data и покажи failure при липсващ accessible name."
    },
    {
      "s": "E2E проверява реален browser flow: каталог, курс, урок, отбелязване и export. Screenshot test може да открие визуална регресия, но е податлив на нестабилни шрифтове, анимации и viewport. Фиксирай тестова среда и изключи motion при визуални сравнения.",
      "k": [
        "Мериш качество, а не визуална сложност.",
        "Тестът минава без външен API; има видимо доказателство за правилен прогрес и обратно навигиране."
      ],
      "t": "Напиши сценарий Playwright или аналог: започни курс, маркирай урок, reload и провери прогреса. Добави mobile viewport и reduced-motion. Приложи screenshot за homepage на фиксирана резолюция."
    },
    {
      "s": "Преди memoization трябва да измериш, защото излишният useMemo усложнява кода. React Profiler показва commit durations, а lazy routes и code splitting намаляват initial payload. При изцяло inline HTML разделянето на chunk-ове може да не е приложимо, затова оптимизирай съдържанието и рендера според реалния deployment.",
      "k": [
        "Мериш качество, а не визуална сложност.",
        "Покажи преди/след измервания и обясни защо оптимизацията си струва; няма скрити duplicate renders от твоя код."
      ],
      "t": "Измери commit time при филтриране на 500 курса, добави memoization само за скъпа стабилна операция и сравни медиани. Запиши какво се случва при променен dependency."
    },
    {
      "s": "Performance бюджетът включва LCP, INP, CLS и total JS, не само FPS. Анимации с transform/opacity са по-подходящи от анимиране на layout свойства; prefers-reduced-motion е задължителна алтернатива. По-слаб телефон трябва да остане функционален дори с FX OFF.",
      "k": [
        "Мериш качество, а не визуална сложност.",
        "Няма хоризонтален overflow, CLS регресия или неизползваем екран при motion off; отчет с реални измервания."
      ],
      "t": "Измери страница със 100 карти на десктоп и телефон, включително low-end emulation и reduced motion. Ограничете визуалните ефекти и провери focus, scroll и memory usage."
    }
  ],
  [
    {
      "s": "Разделянето на routes, domain models, storage и UI намалява разпространението на зависимости. Не започвай със сложен state manager без реална необходимост. Използвай feature folders с ясни imports и contract tests за границите на modules.",
      "k": [
        "Доставяш локално приложение с устойчиви тестове, достъпност и документирано поведение.",
        "Може да замениш storage без да променяш CourseCard; tests продължават да работят."
      ],
      "t": "Раздели мини dashboard на catalog, progress и settings features. Опиши кои компоненти са presentational и кои държат state; добави архитектурно правило да не се import-ва UI в domain слой."
    },
    {
      "s": "Production build трябва да бъде възпроизводим, със същия lockfile и Node версия като CI. За GitHub Pages трябва да се съобрази base path; за hash routing не е нужен server rewrite. Артефактът трябва да се свърже с точния SHA и да не съдържа секрети.",
      "k": [
        "Доставяш локално приложение с устойчиви тестове, достъпност и документирано поведение.",
        "Build минава на clean install, deep links са стабилни, bundle не включва фиктивен server secret."
      ],
      "t": "Направи локален production build на мини dashboard, стартирай preview и отвори deep link след reload. Добави GitHub Actions с install, test, build и artifact validation."
    },
    {
      "s": "Frontend не може сам да наложи authorization към доверен backend; ролите в UI са само подсказки. Проверявай dependency updates, CSP политика, тестове за keyboard, a11y contrast и runtime validation. Нов release трябва да има rollback план за локални данни.",
      "k": [
        "Доставяш локално приложение с устойчиви тестове, достъпност и документирано поведение.",
        "Всяка критична проверка има резултат и собственик; няма претенция че зелен build е независим security audit."
      ],
      "t": "Създай checklist за dashboard: keyboard-only, screen-reader names, storage migration, malformed import, no secrets, reduced motion, build SHA и recovery от corrupted JSON."
    },
    {
      "s": "README за production проект трябва да описва audience, prerequisites, setup, run/test/build, архитектура, ограничения, лиценз и известни рискове. Reviewer оценява и UX и a11y, не само TypeScript. Работещо demo с ясно ограничение е по-ценно от маркетингова декларация.",
      "k": [
        "Доставяш локално приложение с устойчиви тестове, достъпност и документирано поведение.",
        "Непознат разработчик може да инсталира, тества и демонстрира проекта по инструкциите без скрити стъпки."
      ],
      "t": "Напиши README и PR описание за dashboard. Включи screenshot, известни ограничения, инструкция за възстановяване на export и security/privacy notes. Симулирай peer review със седем конкретни въпроса."
    },
    {
      "s": "Самостоятелна проверка на основните понятия от модула.",
      "k": [
        "Доставяш локално приложение с устойчиви тестове, достъпност и документирано поведение."
      ],
      "z": [
        [
          "Защо screenshot test може да е flaky?",
          [
            "Анимации, шрифтове и viewport променят изображението",
            "Понеже няма HTML",
            "Защото React няма рендер",
            "Защото TypeScript не компилира CSS"
          ],
          0
        ],
        [
          "Какво измерва INP?",
          [
            "Размер на видео файл",
            "Отзивчивост към потребителски взаимодействия",
            "Брой Git commits",
            "Само време за DNS"
          ],
          1
        ],
        [
          "Каква е ролята на CI за production артефакт?",
          [
            "Автоматично прави приложението акредитирано",
            "Заменя code review",
            "Свързва проверен код и build към точен SHA",
            "Гарантира липса на всички дефекти"
          ],
          2
        ]
      ]
    },
    {
      "s": "Създай оригинален React + TypeScript dashboard с каталог, търсене, филтри, преглед на урок, локален progress, export/import, settings, language UI и keyboard достъпност. Използвай фиктивни данни и ясно описан local-only модел; не копирай proprietary дизайн.",
      "k": [
        "Финален проект с измерими критерии",
        "Минимум 20 unit/component tests, 5 E2E сценария, responsive smoke при 390 px, reduced-motion и screen reader labels, strict typecheck, runtime parsing и GitHub Actions build за точния SHA. Добави documented storage migration и rollback."
      ],
      "t": "Минимум 20 unit/component tests, 5 E2E сценария, responsive smoke при 390 px, reduced-motion и screen reader labels, strict typecheck, runtime parsing и GitHub Actions build за точния SHA. Добави documented storage migration и rollback."
    }
  ]
];
