# DYRAXIUM P1 — изпълними учебни лаборатории

Тези лаборатории съдържат **учебни референтни реализации** за седемте P1 курса. Целта е проверим пример за избрани принципи, а не твърдение, че всички 154 учебни единици са преминали пълен функционален или педагогически одит.

## Стартиране

Python 3.11+ и Node.js 22+ са достатъчни. Няма нужда от Docker, Kubernetes, GPU, микрофон, MIDI controller, интернет или production credentials.

    python3 -m unittest discover -s labs/p1 -p "test_*.py" -v
    node --test labs/p1/*.test.mjs

## Покритие и ограничения

| Направление | Проверими примери |
|---|---|
| Дискретна математика | Биномен коефициент, deterministic топологична подредба, откриване на цикли |
| Operating Systems | FCFS, arrival-aware Round Robin, FIFO/LRU page faults |
| Docker / CI/CD | SHA256 manifests, exact commit SHA и отказ при променен artifact |
| ML Engineering | Confusion matrix, precision/recall/F1, Brier score, времево разделяне на данни |
| RAG Evaluation | Recall@k, reciprocal rank, source permissions и локален SQLite FTS5 index |
| Data Engineering | Idempotent SQLite ingestion, transaction rollback, lineage digest |
| Creative Coding | Синусоидален сигнал, RMS, MIDI notes/CC, OSC paths и 24 PPQN beat timing |

Python лабораториите използват synthetic identifiers и SQLite in-memory. OSC парсерът не отваря порт. Web MIDI demo е чиста JavaScript функция, не иска browser permissions. Няма реален audio playback, outbound requests или промяна на конфигурацията на компютъра.

**Критични ограничения:** toy scheduler не е Linux kernel scheduler, toy permission filter не е production auth, FTS5 тестът не замества evaluation на реален RAG, а MIDI parser обработва подмножество от трибайтови channel messages, не пълен MIDI 1.0/2.0 stack. Нито една лаборатория не е независим security audit или сертификация.

## Методология

При добавяне на упражнение се изискват вход и очакван изход, нормален случай, граничен случай, отрицателен тест, кратко обяснение на limitations и проверка чрез CI. Първите редакции на курсовете са на български. Независимата педагогическа рецензия и хардуерните E2E тестове остават отделни release критерии.

[Академична програма](../../docs/curriculum-next-stages.md) · [Машинни данни за P1](../../docs/p1-learning-evidence.json)
