import type { Course } from "../courses";
export const ethicalHacking: Course = {
  "slug": "etichno-hakerstvo-kibersigurnost",
  "name": "Етично хакерство и киберсигурност: професионална академия",
  "cat": "Софтуер",
  "level": "Начинаещи → напреднали (само разрешени лаборатории)",
  "summary": "18 модула и 128 практически учебни единици: Linux, мрежи, Wireshark, Nmap, Burp Suite, OWASP ZAP, безопасни уеб и API тестове, cloud, digital forensics, SIEM, SOC и два проекта. Подробен каталог на инструменти; всички тестове са само върху собствена или изрично разрешена учебна инфраструктура.",
  "outcomes": [
    "Изграждаш възпроизводима законна лаборатория с изолирани VM, контейнери и разрешени цели.",
    "Четеш мрежов трафик, системни и приложни логове и анализираш защити и пропуски.",
    "Използваш защитно специализирани инструменти и интерпретираш резултатите без фалшиви заключения.",
    "Валидираш authentication, authorization, TLS, API и cloud конфигурация със собствени фикстури.",
    "Пишеш защитни поправки, регресионни тестове, incident timeline и професионален доклад."
  ],
  "prereq": [
    "Основи на компютърни мрежи и HTTP",
    "Базов терминал и файлове в Linux или Windows",
    "Python или JavaScript за автоматизиране на упражненията",
    "Изрично разрешение за всички тестови системи"
  ],
  "tools": [
    "Linux/WSL2",
    "VirtualBox или Hyper-V",
    "Docker/Podman",
    "Wireshark",
    "tcpdump/tshark",
    "Nmap (само 127.0.0.1 и разрешена лаборатория)",
    "Burp Suite Community",
    "OWASP ZAP",
    "mitmproxy",
    "curl/HTTPie",
    "Python 3",
    "OpenSSL",
    "Git",
    "Ghidra",
    "YARA",
    "Sigma",
    "Zeek",
    "Suricata",
    "Wazuh",
    "Semgrep",
    "CodeQL",
    "Gitleaks",
    "Trivy",
    "Syft/Grype",
    "Lynis",
    "OWASP Juice Shop/WebGoat (само изолирани)"
  ],
  "modules": [
    {
      "t": "Етика, право, мандат и професионална методология",
      "goal": "Планираш киберодит с конкретно писмено разрешение, собственик на ресурса, граници на теста, критерии за спиране и процедура за отговорно съобщаване на находките.",
      "l": [
        [
          "Етично хакерство, разрешение и писмен мандат",
          75,
          "l"
        ],
        [
          "Rules of engagement като изпълнима политика",
          65,
          "l"
        ],
        [
          "Threat model, активи и доверителни граници",
          70,
          "l"
        ],
        [
          "Лични данни, класификация на секрети и retention",
          75,
          "l"
        ],
        [
          "OWASP WSTG, ASVS, NIST и MITRE ATT&CK",
          65,
          "l"
        ],
        [
          "Докладване, severity и responsible disclosure",
          70,
          "l"
        ],
        [
          "Контролен тест: Етика, право, мандат и професионална методология",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "Изолирана лаборатория: VM, WSL2, Docker и тестови приложения",
      "goal": "Изграждаш професионална безопасна лаборатория с ограничени системни права, собствени образци, локални мрежови услуги и ясно разделение между изолиране, възстановяване и наблюдение.",
      "l": [
        [
          "Windows, WSL2 и Linux VM: сравнение на граници",
          75,
          "l"
        ],
        [
          "Snapshots, проверка на checksum и възстановяване",
          65,
          "l"
        ],
        [
          "Собствен HTTP server на 127.0.0.1 и контрол на достъпа",
          70,
          "l"
        ],
        [
          "Контейнерни ограничения и least privilege",
          75,
          "l"
        ],
        [
          "OWASP Juice Shop и WebGoat само в изолация",
          65,
          "l"
        ],
        [
          "Тестов план, откази, времеви лимити и повторяемост",
          70,
          "l"
        ],
        [
          "Контролен тест: Изолирана лаборатория: VM, WSL2, Docker и тестови приложения",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "Linux, Windows, терминал, Python и защитни скриптове",
      "goal": "Усвояваш ключови системни умения и програмиране за проверка на собствени конфигурации, файлови права, процеси и логове без извършване на действия срещу чужди хостове.",
      "l": [
        [
          "Пътища, файлови права и минимални привилегии",
          75,
          "l"
        ],
        [
          "Собствени процеси, PID, sockets и local services",
          65,
          "l"
        ],
        [
          "Bash/PowerShell и безопасна обработка на текстови логове",
          70,
          "l"
        ],
        [
          "JSON, CSV, SQLite и валидация на защитен inventory",
          75,
          "l"
        ],
        [
          "Git, проверки преди commit и secret hygiene",
          65,
          "l"
        ],
        [
          "Python unit tests, type hints и безопасни CLI аргументи",
          70,
          "l"
        ],
        [
          "Контролен тест: Linux, Windows, терминал, Python и защитни скриптове",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "TCP/IP, DNS, HTTP и TLS: как функционират мрежите",
      "goal": "Разбираш мрежовите слоеве, маршрутизацията, имената, протоколите и времената за изчакване, така че да отличаваш нормален трафик от погрешна настройка без неоправдани заключения.",
      "l": [
        [
          "OSI и TCP/IP: frame, packet, segment и request",
          75,
          "l"
        ],
        [
          "IPv4, IPv6, loopback и CIDR без външно сканиране",
          65,
          "l"
        ],
        [
          "TCP handshake, UDP datagrams, retries и timeout",
          70,
          "l"
        ],
        [
          "DNS записи, TTL и кеширане на адреси",
          75,
          "l"
        ],
        [
          "HTTP методы, headers, статуси и кеш политика",
          65,
          "l"
        ],
        [
          "TLS certificate chain, hostname и trust anchors",
          70,
          "l"
        ],
        [
          "Контролен тест: TCP/IP, DNS, HTTP и TLS: как функционират мрежите",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "Инвентаризация, собствена мрежа и Nmap без външни цели",
      "goal": "Използваш Nmap за ограничена разрешена инвентаризация на собствени услуги, проверяваш откритите портове срещу реален service inventory и избягваш погрешни твърдения за уязвимости.",
      "l": [
        [
          "Asset inventory, собственик и класификация на услуги",
          75,
          "l"
        ],
        [
          "Nmap fundamentals, разрешен локален порт и резултат",
          65,
          "l"
        ],
        [
          "Service banners, protocol confirmation и false positives",
          70,
          "l"
        ],
        [
          "Firewall rules, ports и reachability matrix",
          75,
          "l"
        ],
        [
          "Nmap XML отчет и безопасна автоматизация",
          65,
          "l"
        ],
        [
          "Rate budgets, stop conditions и комуникация на находки",
          70,
          "l"
        ],
        [
          "Контролен тест: Инвентаризация, собствена мрежа и Nmap без външни цели",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "Мрежова криминалистика: Wireshark, tshark, tcpdump и Zeek",
      "goal": "Разчиташ безопасно собствени packet captures, изграждаш timeline на клиентско поведение, различаваш metadata от съдържание и документираш ограниченията на мрежовото наблюдение.",
      "l": [
        [
          "PCAP, PCAPNG и произход на packet captures",
          75,
          "l"
        ],
        [
          "Wireshark display filters и точна интерпретация",
          65,
          "l"
        ],
        [
          "TCP stream reassembly и retransmission анализ",
          70,
          "l"
        ],
        [
          "DNS, TLS handshake и какво се вижда без decrypted payload",
          75,
          "l"
        ],
        [
          "Zeek и Suricata като сетивни системи, не оракули",
          65,
          "l"
        ],
        [
          "Timeline, пакетни доказателства и безопасен мрежов отчет",
          70,
          "l"
        ],
        [
          "Контролен тест: Мрежова криминалистика: Wireshark, tshark, tcpdump и Zeek",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "HTTP proxy и уеб анализ: Burp Suite, OWASP ZAP и mitmproxy",
      "goal": "Използваш защитно HTTP proxy инструментите за наблюдение на собствено приложение, разбираш request/response, cookies, headers и правила за ограничен автоматизиран тест.",
      "l": [
        [
          "Intercepting proxy и граница на разрешеното наблюдение",
          75,
          "l"
        ],
        [
          "Burp Suite Community: Proxy, Repeater и Decoder",
          65,
          "l"
        ],
        [
          "OWASP ZAP: passive scan, contexts и alerts",
          70,
          "l"
        ],
        [
          "mitmproxy и HTTP flows като данни",
          75,
          "l"
        ],
        [
          "HTTP security headers и браузърни политики",
          65,
          "l"
        ],
        [
          "Proxy findings, false positives и повторен тест след поправка",
          70,
          "l"
        ],
        [
          "Контролен тест: HTTP proxy и уеб анализ: Burp Suite, OWASP ZAP и mitmproxy",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "OWASP Top 10:2025 и защитно тестване на собствени уеб приложения",
      "goal": "Разбираш десетте категории от OWASP Top 10:2025 като причини и рискове, а не готов exploit списък, и за всяка създаваш безопасни регресионни проверки върху локално приложение.",
      "l": [
        [
          "A01 Broken Access Control и A02 Security Misconfiguration",
          75,
          "l"
        ],
        [
          "A03 Software Supply Chain и A08 Integrity Failures",
          65,
          "l"
        ],
        [
          "A04 Cryptographic Failures и A07 Authentication Failures",
          70,
          "l"
        ],
        [
          "A05 Injection и A06 Insecure Design",
          75,
          "l"
        ],
        [
          "A09 Security Logging & Alerting и A10 Exceptional Conditions",
          65,
          "l"
        ],
        [
          "OWASP Top 10 срещу ASVS и WSTG: coverage matrix",
          70,
          "l"
        ],
        [
          "Контролен тест: OWASP Top 10:2025 и защитно тестване на собствени уеб приложения",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "API Security: REST, GraphQL, роли и защита на данните",
      "goal": "Тестваш и защитаваш собствени API договори с фиктивни роли, input schema, authorization matrix, безопасни rate limits и изрична проверка на всички отрицателни сценарии.",
      "l": [
        [
          "OpenAPI, API contract и schema validation",
          75,
          "l"
        ],
        [
          "BOLA/IDOR и resource ownership verification",
          65,
          "l"
        ],
        [
          "Rate limits, quotas и безопасно управление на натоварване",
          70,
          "l"
        ],
        [
          "GraphQL schema, query complexity и field authorization",
          75,
          "l"
        ],
        [
          "API secrets, token scopes и service-to-service trust",
          65,
          "l"
        ],
        [
          "API regression suite, negative cases и report contract",
          70,
          "l"
        ],
        [
          "Контролен тест: API Security: REST, GraphQL, роли и защита на данните",
          30,
          "q"
        ],
        [
          "Междинен проект: сигурна лаборатория и пълен технически отчет",
          300,
          "p"
        ]
      ]
    },
    {
      "t": "Identity: authentication, session, MFA, OAuth и secret management",
      "goal": "Изграждаш и проверяваш защитни потоци за идентичност с локални фиктивни потребители, краткоживеещи сесии, минимални роли и безопасен процес за възстановяване на достъп.",
      "l": [
        [
          "Authentication, authorization и доказателства за идентичност",
          75,
          "l"
        ],
        [
          "Password storage: salt, Argon2id и защо SHA256 не стига",
          65,
          "l"
        ],
        [
          "Session cookies, rotation, expiration и logout",
          70,
          "l"
        ],
        [
          "MFA, recovery и човешки фактор",
          75,
          "l"
        ],
        [
          "OAuth 2.0, OIDC, PKCE и redirect URI политики",
          65,
          "l"
        ],
        [
          "Secrets, vault, rotation и machine identities",
          70,
          "l"
        ],
        [
          "Контролен тест: Identity: authentication, session, MFA, OAuth и secret management",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "Криптография, TLS, PKI и защита на чувствителните данни",
      "goal": "Разбираш разликата между confidentiality, integrity и authentication, проверяваш сертификатни политики, правилна употреба на стандартни криптографски библиотеки и безопасно управление на ключове.",
      "l": [
        [
          "Hash функции, HMAC, salt и дигитални подписи",
          75,
          "l"
        ],
        [
          "Симетрично шифроване, nonce, AEAD и key reuse",
          65,
          "l"
        ],
        [
          "Public key, certificates, CA и chain of trust",
          70,
          "l"
        ],
        [
          "TLS 1.3, forward secrecy и secure protocol configuration",
          75,
          "l"
        ],
        [
          "Key lifecycle, KMS, secret vault и rotation strategy",
          65,
          "l"
        ],
        [
          "Threat model за криптографска система и правилно тестване",
          70,
          "l"
        ],
        [
          "Контролен тест: Криптография, TLS, PKI и защита на чувствителните данни",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "Secure coding, SAST, SBOM, dependency security и CI/CD",
      "goal": "Използваш защитни проверки на собствения изходен код и зависимости, управляваш CVE findings, произхода на артефакти и политиките за сливане, вместо да приемаш зелена скенер икона за пълна сигурност.",
      "l": [
        [
          "Secure coding и безопасни граници на входа",
          75,
          "l"
        ],
        [
          "Semgrep и CodeQL: SAST с потвърждение на находки",
          65,
          "l"
        ],
        [
          "SCA, CVE, CVSS и зависимостта от контекста",
          70,
          "l"
        ],
        [
          "SBOM, build provenance, hashes и подписи на артефакти",
          75,
          "l"
        ],
        [
          "CI security gates, branch protection и least-privilege tokens",
          65,
          "l"
        ],
        [
          "Trivy, Grype и container filesystem scan",
          70,
          "l"
        ],
        [
          "Контролен тест: Secure coding, SAST, SBOM, dependency security и CI/CD",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "Cloud, Docker, Kubernetes, IAM и Infrastructure as Code",
      "goal": "Оценяваш собствена cloud-native инфраструктура чрез least privilege, безопасни container настройки, IaC policy tests, ограничения на мрежата и управляеми release процеси без достъп до чужди акаунти.",
      "l": [
        [
          "Cloud shared-responsibility и asset ownership",
          75,
          "l"
        ],
        [
          "IAM, service accounts и role-based policies",
          65,
          "l"
        ],
        [
          "Dockerfile, container image и kernel boundaries",
          70,
          "l"
        ],
        [
          "Kubernetes NetworkPolicy, RBAC и admission controls",
          75,
          "l"
        ],
        [
          "Infrastructure as Code: Terraform, Checkov и policy-as-code",
          65,
          "l"
        ],
        [
          "Cloud audit logs, budgets, rotation и incident readiness",
          70,
          "l"
        ],
        [
          "Контролен тест: Cloud, Docker, Kubernetes, IAM и Infrastructure as Code",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "Защита на Linux и Windows endpoints: hardening, updates и audit",
      "goal": "Проверяваш собствени операционни системи чрез inventory, service policy, logs, patch management и достъп, като откриваш отклонения и връщаш конфигурацията без да влияеш на чужди машини.",
      "l": [
        [
          "Baseline hardening и контрол на конфигурацията",
          75,
          "l"
        ],
        [
          "Patch management, CVE applicability и rollback plan",
          65,
          "l"
        ],
        [
          "Lynis и OpenSCAP като системни одит инструменти",
          70,
          "l"
        ],
        [
          "Windows Event Logs, Sysmon и безопасен процесен анализ",
          75,
          "l"
        ],
        [
          "osquery, service inventory и drift detection",
          65,
          "l"
        ],
        [
          "Backup, resilience и access recovery при endpoint инцидент",
          70,
          "l"
        ],
        [
          "Контролен тест: Защита на Linux и Windows endpoints: hardening, updates и audit",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "SOC: логове, SIEM, Sigma, YARA, Zeek и detection engineering",
      "goal": "Създаваш откриваеми защитни събития, нормализираш логове и проектираш изпълними правила за аларми с ограничения срещу шум и прекомерно събиране на данни.",
      "l": [
        [
          "SOC роли, triage, severity и работен процес",
          75,
          "l"
        ],
        [
          "Log schema, timestamps, correlation IDs и retention",
          65,
          "l"
        ],
        [
          "Sigma правила и преносими detection идеи",
          70,
          "l"
        ],
        [
          "YARA за безвредни файлови маркери и ограничения",
          75,
          "l"
        ],
        [
          "SIEM dashboard, alert fatigue и precision/recall",
          65,
          "l"
        ],
        [
          "Detection-as-code, версиране, review и rollback",
          70,
          "l"
        ],
        [
          "Контролен тест: SOC: логове, SIEM, Sigma, YARA, Zeek и detection engineering",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "Digital Forensics и Incident Response: възстановяване на факти",
      "goal": "Изграждаш времева линия на собствен тестов инцидент, пазиш chain of custody, анализираш безопасни образци и съставяш план за ограничаване, възстановяване и последващи подобрения.",
      "l": [
        [
          "Incident response lifecycle и подготовка преди инцидент",
          75,
          "l"
        ],
        [
          "Chain of custody, hashes и запазване на evidence",
          65,
          "l"
        ],
        [
          "Filesystem metadata и timeline без достъп до чужди файлове",
          70,
          "l"
        ],
        [
          "Memory forensics и Volatility 3 като концепция",
          75,
          "l"
        ],
        [
          "CyberChef, encodings, artifact parsing и устойчивост на грешки",
          65,
          "l"
        ],
        [
          "Incident report, root cause, corrective action и tabletop review",
          70,
          "l"
        ],
        [
          "Контролен тест: Digital Forensics и Incident Response: възстановяване на факти",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "Мобилна, безжична и IoT сигурност в разрешена симулация",
      "goal": "Разбираш моделите на доверие при телефони, Wi-Fi, Bluetooth и embedded устройства, анализираш настройки и данни само в собствена среда и отличаваш симулиран тест от физически потвърден резултат.",
      "l": [
        [
          "Android permission model, intents и sandbox boundaries",
          75,
          "l"
        ],
        [
          "Mobile API, secure storage и device-bound secrets",
          65,
          "l"
        ],
        [
          "Wi-Fi security, WPA3 и домашна конфигурация без прихващане",
          70,
          "l"
        ],
        [
          "Bluetooth Low Energy: pairing, permissions и данни",
          75,
          "l"
        ],
        [
          "IoT firmware, updates, signatures и безопасни boot политики",
          65,
          "l"
        ],
        [
          "Mobile/IoT threat model и validation without hardware",
          70,
          "l"
        ],
        [
          "Контролен тест: Мобилна, безжична и IoT сигурност в разрешена симулация",
          30,
          "q"
        ]
      ]
    },
    {
      "t": "Професионален етичен одит, управление на риска и финална защита",
      "goal": "Планираш пълна разрешена проверка от инвентар и мандат до тестове, защитни поправки, детекция и отчет, с ясна проследимост между доказателства, риск и реално изпълнени резултати.",
      "l": [
        [
          "Методология, фази на engagement и контрол на scope",
          75,
          "l"
        ],
        [
          "Vulnerability verification, evidence и false positive triage",
          65,
          "l"
        ],
        [
          "Риск: CVSS, business context, likelihood и priority",
          70,
          "l"
        ],
        [
          "Професионален report: executive summary и технически приложения",
          75,
          "l"
        ],
        [
          "Retest, acceptance gate, residual risk и sign-off",
          65,
          "l"
        ],
        [
          "Портфолио, професионални роли, правни граници и учене",
          70,
          "l"
        ],
        [
          "Контролен тест: Професионален етичен одит, управление на риска и финална защита",
          30,
          "q"
        ],
        [
          "Финален проект: разрешен киберодит, защита, откриване и повторна проверка",
          600,
          "p"
        ]
      ]
    }
  ]
};
