# DYRAXIUM — Етично хакерство и киберсигурност: професионална академия

**Курс:** [Етично хакерство и киберсигурност](https://shkola.dyrakarmy.eu/#/kurs/etichno-hakerstvo-kibersigurnost)
**Състояние:** първо пълно авторско издание, **без независима педагогическа рецензия и без професионална акредитация**.
**Обем:** **18 модула · 128 учебни единици · 108 практически урока · 18 теста (54 въпроса) · 2 проекта · 150 часа планирано натоварване с упражнения**. Обучителните часове са проектна оценка, а не измерено време от реални курсисти.

## За кого е курсът

Подходящ е за програмисти, системни администратори, студенти и бъдещи професионалисти в security operations, defensive engineering, DevSecOps и **оторизирани** тестове. Предишен опит в незаконно проникване не е нужен, не се насърчава и не е допустим. Полезни основи са команден ред, Python, компютърни мрежи, HTTP и Git.

**Строга граница:** работи само върху собствена инфраструктура или цели с изрично разрешение. Умишлено уязвими training приложения се стартират само изолирано и в рамките на лицензите им. Няма упражнения за чужди credentials, социално инженерство срещу реални лица, прескачане на лицензи, ексфилтрация, malware deployment, сканиране на обществени мрежи, DoS или заобикаляне на защитни системи. Ако не можеш да докажеш обхвата, прекрати активното тестване.

## Учебна карта

| № | Модул | Основен резултат |
|---:|---|---|
| 1 | Етика, право, мандат и професионална методология | Писмен scope, ROE, risk register, evidence |
| 2 | Изолирана лаборатория: VM, WSL2, Docker и тестови приложения | Host-only VM, snapshots, локален HTTP fixture |
| 3 | Linux, Windows, терминал, Python и защитни скриптове | Files, ACL, безопасен parser и unit tests |
| 4 | TCP/IP, DNS, HTTP и TLS: как функционират мрежите | Layer models, sockets, DNS cache и certificate validation |
| 5 | Инвентаризация, собствена мрежа и Nmap без външни цели | Собствен asset inventory и ограничен локален port review |
| 6 | Мрежова криминалистика: Wireshark, tshark, tcpdump и Zeek | Авторски PCAP, filters и timeline |
| 7 | HTTP proxy и уеб анализ: Burp Suite, OWASP ZAP и mitmproxy | Разрешен localhost traffic, passive findings, retest |
| 8 | OWASP Top 10:2025 и защитно тестване на собствени уеб приложения | Всички A01–A10 категории и coverage matrix |
| 9 | API Security: REST, GraphQL, роли и защита на данните | Schema, BOLA/IDOR защита, rate limits и 1-ви проект |
| 10 | Identity: authentication, session, MFA, OAuth и secret management | Сесии, Argon2id, reset, OIDC/PKCE и фиктивни credentials |
| 11 | Криптография, TLS, PKI и защита на чувствителните данни | Hash vs HMAC vs signature, AEAD и certificate policy |
| 12 | Secure coding, SAST, SBOM, dependency security и CI/CD | Semgrep, CodeQL, Trivy, SBOM, exact-SHA gates |
| 13 | Cloud, Docker, Kubernetes, IAM и Infrastructure as Code | Least privilege, IaC policy, NetworkPolicy и cloud review |
| 14 | Защита на Linux и Windows endpoints: hardening, updates и audit | Baselines, patching, Lynis/osquery, recovery |
| 15 | SOC: логове, SIEM, Sigma, YARA, Zeek и detection engineering | Log correlation, detection rules и precision/recall |
| 16 | Digital Forensics и Incident Response: възстановяване на факти | Chain of custody, timeline, forensic triage и tabletop |
| 17 | Мобилна, безжична и IoT сигурност в разрешена симулация | Android permissions, BLE, Wi-Fi policy и toy firmware |
| 18 | Професионален етичен одит, управление на риска и финална защита | Пълен доклад, retest, residual risk и финален проект |

**Учебни единици:** всеки модул съдържа шест разписани практически урока и интерактивен тест с три въпроса. Модули 9 и 18 добавят съответно междинен и финален проект. Всеки от 108-те урока съдържа обяснение на концепцията, учебен пример, подробно практическо упражнение, приемателни критерии, типичен проблем и контролни въпроси.

## Софтуер и специализирани инструменти

[Професионален каталог на софтуера](ethical-hacking-toolbox.md) групира десетки официални инструменти и техните документации: Kali/Ubuntu, VM/WSL2, Docker, Wireshark, Nmap, Burp Suite, ZAP, mitmproxy, OpenSSL, Semgrep, CodeQL, Trivy, Gitleaks, Wazuh, Sigma, YARA, Autopsy, Volatility, Ghidra и други. Описани са цели, начален безопасен сценарий и оперативни ограничения.

**Избор на среда:** можеш да започнеш само с Python и браузър, без платени програми, виртуална машина или публичен сървър. При наличие на WSL2/VM надграждай с packet inspection и приложение с фиктивни данни. Няма изискване да се използва всеки изброен инструмент; един курс не доказва на практика всички инструменти и устройства.

## Път на практика и изпълними лаборатории

[Безопасни лаборатории](../labs/ethical-hacking/README.md) използват **само Python стандартната библиотека**, локални фикстури и временен HTTP server върху 127.0.0.1. Покриват:
- allowlist и отказ при адреси извън учебния обхват;
- role matrix и object-level authorization;
- cookies, basic security headers и секретни полета;
- rate limiting с фиксиран часовник и безопасни retries;
- checksum manifests, синтетични security events и log redaction;
- path traversal validation и CSV export protection;
- PCAP fixture headers и guard при truncated binary data;
- кратък loopback HTTP end-to-end тест без реални акаунти.

Запускане на общия учебен контрол:

    node scripts/check-ethical-hacking.mjs
    python3 -m unittest discover -s labs/ethical-hacking -p 'test_*.py' -v

**Критично:** автоматичните тестове доказват само изрично проверените функции. Не доказват работа на Ghidra, Android emulator, Wi-Fi хардуер, SIEM или реално успешно оторизирано penetration test изпълнение.

## Междинен проект: модул 9

Създай авторска локална учебна услуга с два фиктивни потребителя, public courses и private notes. Изгради permissions matrix, валидирай cookie/session controls, ограничаване на заявки, event logging и три защитни поправки. Предай възпроизводим отчет с **20+ regression tests**. Работата трябва да може да се повтори без реални акаунти или външни адреси.

## Финален проект: модул 18

Извърши **разрешен защитен одит на собствена малка инфраструктура**, включващ архитектура и данни, asset inventory, threat model, ограничена активна проверка само на loopback, static review, detection log timeline, risk register, защитни поправки и retest. Упражнението се оценява по **100 точки**; минимум **85/100 и нула нарушения на обхвата**. Отчетът съдържа кои тестове са изпълнени и кои са симулирани или непотвърдени.

## Зависимости и пътека към професията

1. **Начален етап:** модули 1–4, Linux/Windows, Python, мрежи и базово HTTP.
2. **Етично техническо тестване:** 5–10, собствена мрежа, Wireshark, ZAP/Burp, HTTP/API и identity.
3. **Защита на продукт и инфраструктура:** 11–14, crypto, DevSecOps, supply chain, cloud и endpoints.
4. **Реакция и експертност:** 15–18, SOC, DFIR, mobile/IoT, отчет и независима защита.

В сайта всяка тема има собствена позиция в учебния прогрес и може да се включи в стандартния офлайн HTML пакет. Старите 41 курса и техните локални ключове се запазват без преномериране.

## Справочници и стандарти

- [OWASP Top 10:2025](https://top10.owasp.org/2025/)
- [OWASP Web Security Testing Guide](https://wstg.owasp.org/)
- [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)
- [OWASP Mobile Application Security](https://mas.owasp.org/)
- [Nmap Reference Guide](https://nmap.org/docs.html)
- [Wireshark Documentation](https://www.wireshark.org/docs/)
- [OWASP ZAP Documentation](https://www.zaproxy.org/docs/)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)

**Педагогическо ограничение:** материалът е първо редакционно издание, не е подписан от независими преподаватели и не е сертифициран. Инструментални E2E тестове извън локалните референтни лаборатории трябва да се провеждат отделно с реално наличен софтуер, устройства, разрешение и проверими логове.
