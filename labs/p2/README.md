# DYRAXIUM P2 — изпълними учебни лаборатории

Тези лаборатории съдържат **учебни референтни реализации** за трите първи P2 специализации. Целта е проверим пример за избрани принципи, а не твърдение, че всички 66 учебни единици са преминали пълен функционален или педагогически одит.

## Стартиране

Python 3.11+ и Node.js 22+ са достатъчни. Няма нужда от емулатор, Flutter/React Native SDK, OpenCV, GPU, Docker или интернет.

    python3 -m unittest discover -s labs/p2 -p "test_*.py" -v
    node --test labs/p2/*.test.mjs
    python3 labs/p2/replicated_kv.py
    python3 labs/p2/cv_metrics.py --demo

## Покритие и ограничения

| Направление | Проверими примери |
|---|---|
| Мобилни приложения | Draft validation, schema migration, идемпотентен outbox, conflict по rev, crash restore, retry класификация, redacted logs |
| Distributed systems | Quorum write/read, minority отказ, duplicate op id, стар term, tombstone, catch-up и lag |
| Computer Vision | PPM header отказ, resize/crop, train-only статистики, group split, centroid vs majority, IoU matching, възпроизводим отчет |

Мобилната лаборатория е domain слой в JavaScript, не native UI. Toy KV е in-process репликация с crash/omission модел, не Raft и не production база. CV лабораторията ползва synthetic 8x8 фигури, не реални снимки и не deep learning framework.

**Критични ограничения:** успешните unit тестове не доказват battery/OEM поведение на телефон, Byzantine fault tolerance или качество върху лични изображения. Първите редакции са на български. Независимата педагогическа рецензия остава отделен release критерий.

## Методология

При добавяне на упражнение се изискват вход и очакван изход, нормален случай, граничен случай, отрицателен тест, кратко обяснение на limitations и проверка чрез CI.

[Академична програма](../../docs/curriculum-next-stages.md) · [Машинни данни за P2](../../docs/p2-learning-evidence.json)
