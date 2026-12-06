# DYRAXIUM Ethical Hacking: безопасни изпълними лаборатории

Тези лаборатории са учебни и **не са програма за сканиране на публични или чужди системи**. Кодът няма външни зависимости, не изтегля инструменти или бинарни файлове и няма истински акаунти и пароли.

**Мрежов обхват:** единствено тестов HTTP server, създаден за тестовете и bind-нат към **127.0.0.1** на динамичен свободен порт. Външни DNS имена, публични IP адреси и непознати ports са изрично забранени в LocalScope.

## Стартиране

Използвай Python 3.11 или по-нова версия:

    python3 -m unittest discover -s labs/ethical-hacking -p 'test_*.py' -v

Курсът и материалите се проверяват отделно:

    node scripts/check-ethical-hacking.mjs

Тестовете имат вградени timeouts. Не е необходим администраторски достъп, виртуална машина, Nmap, Burp Suite, ZAP, cloud акаунт или инсталиране на софтуер за действителни атаки.

## Проверявани контролни функции

- **Scope allowlisting:** само literal loopback и конкретно разрешени ports, безопасен отказ на публичен IP/hostname, грешен порт или URL с userinfo.
- **Object-level authorization:** собственик на фиктивен ресурс, публично четене, default-deny при неразрешена операция.
- **Cookie policy и HTTP headers:** HttpOnly, Secure, SameSite, CSP, HSTS според HTTPS context, nosniff, cache policy.
- **Privacy:** redaction на Authorization/Cookie/API key и фиктивни имейл адреси преди отчет.
- **Inventory и CSV:** задължителни полета, unique IDs, безопасно извеждане на потенциални spreadsheet formulas.
- **Path and input validation:** отказ при traversal, encoded traversal, Windows drive path и NUL.
- **Rate limiter:** bounded fixed-window test с fake timestamps и разделяне по идентификатор.
- **Artifact provenance:** SHA256 manifests върху фиктивни bytes и откриване на подменени байтове.
- **Detection engineering:** synthetic repeated-login-denials event correlation и праг на аларма.
- **Packet parsing:** bounded classic little-endian PCAP header reader, с отказ при truncated frames и невалидни размери.
- **Read-only HTTP integration:** GET /health (200), неизвестен ресурс (404), POST (405), безопасни response headers и недостъпност на чужда цел.

Тези функции **не са production security controls** и не са пълни анализатори на мрежов трафик. Резултатът не сертифицира защита на действително приложение.

## Къде са софтуерните инструменти

[Каталог с инструменти и официални източници](../../docs/ethical-hacking-toolbox.md): Kali/Ubuntu, Docker, Nmap, Wireshark, tshark, Burp Suite, OWASP ZAP, mitmproxy, OpenSSL, Semgrep, CodeQL, Trivy, Gitleaks, Wazuh, Sigma, YARA, Ghidra и други. Тези програми **не се инсталират автоматично** и **не са обхванати от референтните тестове**, освен ако реално не са били изпълнени и доказани отделно.

## Приемателен критерий

Доказателство за нова функционалност е проверим тест, версия, обхват и анализ на резултата. Нито една непроверена външна услуга не може да получи статус PASS. При нужда от по-сложна специализирана практика използвай само писмено разрешени тренажори, изолирани VM и отделен одит на риска.

[Пълен учебен план](../../docs/ethical-hacking-masterclass.md) · [Машинно проверим манифест](../../docs/ethical-hacking-curriculum.json)
