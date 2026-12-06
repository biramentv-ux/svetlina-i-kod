# Reverse Engineering — безопасни референтни лаборатории

**Обхват:** изцяло собствени или синтетични образци. Скриптовете само четат байтове и не изпълняват неизвестни бинарни файлове. Примерният C код не отваря мрежови връзки и не чете чужди файлове.

## Автоматични проверки

    python3 -m unittest discover -s labs/reverse-engineering -p 'test_*.py' -v
    python3 scripts/check-reverse-review-coverage.py

Python 3.11+ е достатъчен за parser лабораториите. Не са нужни администраторски права, антивирусни изключения, Ghidra или външни API.

## Компилации за собствено проучване

Linux/macOS (с GCC или Clang):

    cc -std=c11 -O0 -g labs/reverse-engineering/fixture.c -o /tmp/dyx-own-O0
    cc -std=c11 -O2 labs/reverse-engineering/fixture.c -o /tmp/dyx-own-O2
    /tmp/dyx-own-O0 7
    /tmp/dyx-own-O2 7
    objdump -d /tmp/dyx-own-O0
    objdump -d /tmp/dyx-own-O2

Изпълнявай само бинарните файлове, които си компилирал от включения изходен код. В Windows може да използваш локален C компилатор и подходящите инструменти за PE. Не предполагай, че адресите и символите ще са еднакви между системите.

## Какво покриват тестовете

- ELF identification и основни граници за 32/64-bit.
- PE DOS/NT signatures, file offsets и граници на section table.
- WASM magic/version, секции и ограничено u32 LEB128 декодиране.
- Собствен формат DYRX със записи, размери, CRC32 и round-trip.
- Ентропия и SHA256 върху собствена фикстура.
- Невалидни дължини, версии, отрязани headers, дублирани секции и повредени checksums.

Това са **учебни subset parsers**, а не пълни индустриални реализации на спецификациите. CRC32 не е криптографска автентичност. Нито една проверка не доказва, че реален непознат бинарен файл е безопасен. Пълен fuzzing, Ghidra GUI, Android и физически embedded тестове изискват отделна разрешена учебна среда и не са потвърдени от този CI пакет.

[Карта на курса](../../docs/reverse-engineering-masterclass.md) · [Машинно проверим отчет](../../docs/reverse-engineering-expansion.json)
