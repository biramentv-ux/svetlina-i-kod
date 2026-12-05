# DYRAXIUM P0 — проверими локални лаборатории

Тези упражнения са **самостоятелни учебни примери**, а не production-ready backend. Всички примери използват фиктивни данни, локална памет или временни файлове и нямат външни мрежови зависимости.

## Стартиране

```bash
python3 -m unittest discover -s labs/p0 -p 'test_*.py' -v
node --test labs/p0/progress.test.mjs
```

**Git/Testing:** тестът за история и `git revert` създава временно локално хранилище и подава автор на commit само за конкретните команди. Не променя глобалната Git конфигурация.

**SQL:** `python_reference.py` реализира in-memory SQLite база с активни foreign keys, параметризирани заявки, ограничения на прогреса и rollback сценарии. Тестовете проверяват типове, дублирани/липсващи връзки и некоректен вход.

**Мрежи:** length-prefixed TCP frame и socket pair работят локално, без port scan, без интернет и без собствен capture на чужд трафик. Непълният frame и прекалено големият frame се отхвърлят.

**Web Security:** проверките показват защо server-side ownership, output encoding и валидирането са необходими. Функцията за URL policy е **само демонстрация**, не е защитен SSRF fetcher. Production приложение се нуждае от IP/DNS и redirect проверки, network egress политика и timeout budget.

**React + TypeScript:** `progress.mjs` съдържа чиста, лесна за тестване домейн логика за runtime валидация, immutable progress updates и търсене, пригодна за отделен TypeScript/React frontend. Тестовете не изискват DOM и не заместват browser E2E.

## Граница на доказателствата

Успешните тестове доказват само конкретните инварианти на примерите. Те не са независим security audit, production certification, performance benchmark или пълен тест на всички 134 нови учебни единици. За бъдеща редакция на курсовете са нужни експертен review, реални E2E лаборатории и проверка на мобилни устройства.
