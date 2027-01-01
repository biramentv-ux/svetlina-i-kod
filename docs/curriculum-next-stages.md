# DYRAXIUM: P1 курсове и P2 специализации

**P1 е достъпен като първа учебна редакция на български с интерактивни тестове, задания и финални проекти.** Три P2 специализации също са достъпни като първи редакции. Независимата педагогическа и експертна рецензия и пълните преводи предстоят. **Останалите P2 специализации остават план.**

## P1: седем достъпни първи редакции

| Курс | Часове | Пререквизити | Ключови теми | Финален проект |
|---|---:|---|---|---|
| Дискретна математика за програмисти | 25–35 ч. | Алгоритми и структури от данни | Графи, комбинаторика, доказателства и рекурентни зависимости | Доказателство за коректност и графов модел |
| Operating Systems | 35–50 ч. | C или Rust; компютърни мрежи | Процеси, нишки, scheduling, IPC, virtual memory и filesystem | Мини shell или scheduler simulator |
| Docker, CI/CD и cloud-native основи | 30–40 ч. | Git и testing; компютърни мрежи | Контейнери, Compose, images, CI, registry, Kubernetes и observability | CI pipeline с безопасен локален deployment |
| Machine Learning Engineering | 40–55 ч. | Програмиране от нулата; математика за ИИ; SQL | Data leakage, datasets, metrics, sklearn, validation, deployment, drift | Измерима ML система с train/validation/test |
| RAG, агенти и Evaluation Engineering | 30–40 ч. | ИИ агенти; Git/testing; SQL | Retrieval, chunking, tools, structured outputs, eval, permissions | Локален RAG с evaluation dataset и attack tests |
| Data Engineering | 30–45 ч. | SQL и дизайн на бази; Git/testing | Schemas, CSV/JSON/Parquet, ETL, data quality, lineage, orchestration | Offline analytics pipeline с публични данни |
| Creative Coding: WebAudio, MIDI, OSC и Graphics | около 30 ч. | JavaScript; бази на мрежи и VJ | WebAudio, MIDI events, OSC, GLSL, синхронизация, latency | Генеративно AV приложение с локално управление |


## Доказателства за P1 интеграцията

- [Creative Coding: WebAudio, MIDI, OSC и realtime graphics](https://shkola.dyrakarmy.eu/#/kurs/creative-coding-audio-midi): 6 модула, 22 учебни единици, 32 ч 0 мин, 3 теста и проект.
- [Data Engineering: надеждни офлайн тръбопроводи](https://shkola.dyrakarmy.eu/#/kurs/data-engineering-pipelines): 6 модула, 22 учебни единици, 42 ч 10 мин, 3 теста и проект.
- [Дискретна математика за програмисти](https://shkola.dyrakarmy.eu/#/kurs/diskretna-matematika-programisti): 6 модула, 22 учебни единици, 31 ч 0 мин, 3 теста и проект.
- [Docker, CI/CD и cloud-native основи](https://shkola.dyrakarmy.eu/#/kurs/docker-cicd-cloud-native): 6 модула, 22 учебни единици, 37 ч 30 мин, 3 теста и проект.
- [Machine Learning Engineering: от данни до надежден модел](https://shkola.dyrakarmy.eu/#/kurs/machine-learning-engineering): 6 модула, 22 учебни единици, 51 ч 50 мин, 3 теста и проект.
- [Operating Systems: процеси, памет и системни интерфейси](https://shkola.dyrakarmy.eu/#/kurs/operating-systems-praktika): 6 модула, 22 учебни единици, 45 ч 40 мин, 3 теста и проект.
- [RAG, AI агенти и Evaluation Engineering](https://shkola.dyrakarmy.eu/#/kurs/rag-agent-evaluation): 6 модула, 22 учебни единици, 38 ч 10 мин, 3 теста и проект.

[Лабораторни задачи](../labs/p1/README.md) · [Машинно проверим отчет](p1-learning-evidence.json)

## P2: три достъпни първи редакции

| Курс | Часове | Пререквизити | Ключови теми | Финален проект |
|---|---:|---|---|---|
| Мобилни приложения: офлайн клиент с React Native и Flutter | 37 ч | React + TypeScript или програмиране от нулата; Git/testing | Lifecycle, навигация, локален store, outbox, sync, permissions | Офлайн мобилен клиент с тестове |
| Distributed Systems: репликация, консистентност и toy KV | 44 ч | Мрежи, SQL, OS | Откази, репликация, версии, кворуми, партиции, идемпотентност | Replicated key-value toy service |
| Computer Vision: локален класификатор и измерими метрики | 48 ч | ML Engineering; математика за ИИ | Пиксели, признаци, класификация, IoU, shortcut, robustness | Локален image classifier с метрики |

## Доказателства за P2 интеграцията

- [Мобилни приложения: офлайн клиент с React Native и Flutter](https://shkola.dyrakarmy.eu/#/kurs/mobilni-prilozheniya-offline): 6 модула, 22 учебни единици, 37 ч 0 мин, 3 теста и проект.
- [Distributed Systems: репликация, консистентност и toy KV](https://shkola.dyrakarmy.eu/#/kurs/distributed-systems-praktika): 6 модула, 22 учебни единици, 44 ч 0 мин, 3 теста и проект.
- [Computer Vision: локален класификатор и измерими метрики](https://shkola.dyrakarmy.eu/#/kurs/computer-vision-praktika): 6 модула, 22 учебни единици, 48 ч 0 мин, 3 теста и проект.

[Лабораторни задачи](../labs/p2/README.md) · [Машинно проверим отчет](p2-learning-evidence.json)

## P2: оставащи специализации по пътеки

| Специализация | Изисквани P0/P1 основи | Примерен проект |
|---|---|---|
| Desktop приложения с Tauri | Rust + Web frontend | Подписан preview build и IPC boundaries |
| Embedded системи с ESP32 / Pico | C/Rust, операционни системи | Безопасен сензорен контролер |
| WebGPU и realtime graphics | GLSL, математика, JavaScript | Интерактивен графичен renderer |
| GPU compute и ускорители | Алгоритми, линейна алгебра | Benchmark за GPU kernels |
| Compilers, interpreters и AST | Алгоритми, дискретна математика | Мини interpreter с tests |
| Observability и OpenTelemetry | Docker, мрежи | Trace и метрики за локален app |
| Platform Engineering | CI/CD, OS, сигурност | Възпроизводима developer платформа |
| Privacy Engineering | Web Security, бази данни | Data minimization и privacy audit |
| Digital Signal Processing | Математика, програмиране | Филтър и FFT анализатор |
| Audio DSP | DSP, C++/Rust | Realtime limiter или EQ с latency измерване |
| Generative Graphics | Creative Coding, GLSL | Realtime shader generator |
| Game Engines и физика | C++/Rust, алгоритми | 2D/3D physics prototype |
| Network Programming с Rust/C | Компютърни мрежи, системно програмиране | TCP/UDP протокол с tests |

## Условия за публикуване

1. Пълна тематична програма без дублиране на съществуващи курсове; измерими learning outcomes и обосновани пререквизити.
2. Поне шест модула, реални практически лаборатории, тестове и финален проект с рубрика; обявените часове включват самостоятелна практика.
3. Предупреждения за риск и правни ограничения при security, embedded и cloud; всички offensive security лаборатории само в собствен изолиран sandbox.
4. Проверки за съответствие между каталог, Markdown и въпроси; работеща офлайн сборка, CI на точния SHA и регресионни тестове.
5. Независима проверка за техническа коректност и редакционен преглед; за BG/EN/RU/ES не се твърди пълен превод до реално завършване.
6. Новите курсове получават нови постоянни slug идентификатори. Старите hash адреси, ключовете за прогрес и JSON архивите не се променят.

## Приоритет за следващото изпълнение

P1.1 Дискретна математика → P1.2 Operating Systems → P1.3 Docker/CI/CD → P1.4 ML Engineering → P1.5 RAG evaluation → P1.6 Data Engineering → P1.7 Creative Coding. Първите три P2 специализации са публикувани като първи редакции след наличните зависимости. Останалите P2 се активират след проверка на подходящите зависимости, а не само по календар.
