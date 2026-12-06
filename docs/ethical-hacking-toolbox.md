# DYRAXIUM — професионален каталог на софтуер за етично хакерство и защита

**Обхват:** инструменти за обучение, защита, диагностика и **изрично разрешено** тестване. Този каталог не предоставя общо разрешение за сканиране на публични адреси, събиране на пароли, проникване в чужди услуги, прихващане на чужда комуникация или деактивиране на защитни механизми. Линковете сочат официални проекти или първична документация, не непроверени executable mirrors.

## Как да избираш инструмент

Преди инсталация запиши: цел, лицензионни условия, операционна система, версия, checksum/signature, кой е собственик на целта и как да възстановиш лабораторията. Не изтегляй случайни scripts чрез piping към shell. Обновявай инструментите по release notes и оторизиран package manager. Безплатна версия и отворен код не са синоними, а функции и лицензи могат да се променят.

**Нива на употреба:** **R0** = само четене на собствени статични образци; **R1** = собствени локални системи, loopback, безопасна мрежова заявка; **R2** = активни тестове само в специална изолирана лаборатория и с разрешение; **R3** = инструмент с повишен риск или лични данни, изисква отделен план и наблюдение от специалист.

## I. Операционни системи и лабораторна инфраструктура

| Програма | За какво служи | Ниво и първа безопасна задача |
|---|---|---|
| [Kali Linux](https://www.kali.org/docs/) | Дистрибуция с security инструменти | R1: инсталирай **само в лична VM**; това не дава permission за външни сканове |
| [Parrot OS](https://parrotsec.org/docs/) | Linux среда за сигурност и разработка | R1: терминал, локални лаборатории и фиктивни данни |
| [Ubuntu](https://ubuntu.com/tutorials) | Общ Linux за защитен server и лаборатория | R1: собствена VM, непривилегирован потребител и updates |
| [WSL2](https://learn.microsoft.com/en-us/windows/wsl/) | Linux terminal под Windows | R1: Python, компилации, без обещание за пълна security изолация |
| [VirtualBox](https://www.virtualbox.org/manual/) | Виртуални машини и snapshots | R1: отделна VM, host-only мрежа и tested restore |
| [QEMU](https://www.qemu.org/docs/master/) | Емулация на други архитектури | R2: само собствен образ и известна архитектура |
| [Docker](https://docs.docker.com/) | Контейнери и собствени учебни услуги | R1: non-root и binding към 127.0.0.1 |
| [Podman](https://podman.io/docs) | Контейнери с акцент върху rootless workflow | R1: изолирано собствено demo приложение |
| [kind](https://kind.sigs.k8s.io/docs/user/quick-start/) | Локален Kubernetes cluster в контейнери | R1: изолирани фиктивни Pod и NetworkPolicy |
| [OWASP Juice Shop](https://owasp.org/projects/juice-shop) | Нарочно уязвима учебна уеб среда | R2: само изолирано, никога на публичен интерфейс |
| [OWASP WebGoat](https://owasp.org/projects/webgoat) | Интерактивно обучение с контролирани уязвимости | R2: собствена sandbox VM, следвай правилата на проекта |
| [PortSwigger Web Security Academy](https://portswigger.net/web-security) | Безплатни контролирани онлайн labs | R2: работи само в предоставените от платформата задачи |

## II. Мрежи, инвентар и протоколи

| Програма | За какво служи | Ниво и първа безопасна задача |
|---|---|---|
| [Nmap](https://nmap.org/docs.html) | Discovery и инспекция на услуги | R2: само известни портове на **собствен 127.0.0.1** listener |
| [Zenmap](https://nmap.org/zenmap/) | Графичен интерфейс за Nmap | R2: собствен локален host, без широки CIDR диапазони |
| [Wireshark](https://www.wireshark.org/docs/) | Анализ на packet captures | R0: отвори собствен синтетичен PCAP, не прихващай чужд Wi-Fi |
| [tshark](https://www.wireshark.org/docs/man-pages/tshark.html) | Терминален анализ на captures | R0: филтриране на локален fixture |
| [tcpdump](https://www.tcpdump.org/) | Packet capture от разрешен интерфейс | R2: само собствен loopback, със срок и ограничение на обема |
| [Zeek](https://docs.zeek.org/) | Network events и structured logs | R0: обработка на авторски PCAP и event timeline |
| [Suricata](https://docs.suricata.io/) | IDS/IPS и network detection | R0: тестови EVE JSON записи, без live IPS rules |
| [curl](https://curl.se/docs/) | HTTP/HTTPS заявки и метаданни | R1: GET /health на собствен 127.0.0.1 |
| [HTTPie](https://httpie.io/docs/cli) | Четими HTTP заявки | R1: локален fixture API, без чужди tokens |
| [Bruno](https://docs.usebruno.com/) | Offline-first API collections | R1: collection с фиктивни localhost заявки |

## III. Уеб приложения, HTTP proxy и API

| Програма | За какво служи | Ниво и първа безопасна задача |
|---|---|---|
| [Burp Suite](https://portswigger.net/burp/documentation) | Proxy, Repeater и web testing workflow | R2: собствен localhost app, без чужди login flows |
| [OWASP ZAP](https://www.zaproxy.org/docs/) | Proxy, passive checks и защитни тестове | R2: Context само localhost, **passive scan** преди всяка активна проверка |
| [mitmproxy](https://docs.mitmproxy.org/) | Преглед на разрешени HTTP flows | R2: само собствен браузърен профил с временна CA настройка |
| [Chrome DevTools](https://developer.chrome.com/docs/devtools/) | Network, Application и браузърни политики | R1: анализирай собствен сайт и cookies без чужди акаунти |
| [Postman](https://learning.postman.com/docs/) | API collections, schema и contract tests | R1: localhost API и синтетични роли |
| [OWASP WSTG](https://wstg.owasp.org/) | Методи и структура за web security testing | R0: превърни тестовите точки в разрешени regression случаи |
| [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) | Проверими application security изисквания | R0: направи access control матрица за собствен продукт |
| [OWASP Top 10:2025](https://top10.owasp.org/2025/) | Актуална рамка за основни application risks | R0: анализирай всички категории спрямо toy architecture |

## IV. Secure coding, SAST, dependencies и build supply chain

| Програма | За какво служи | Ниво и първа безопасна задача |
|---|---|---|
| [Semgrep](https://semgrep.dev/docs/) | Static анализ на собствения source | R0: сканирай примерна собствена функция и валидирай резултата |
| [CodeQL](https://codeql.github.com/docs/) | Semantic code analysis и data flows | R0: фиктивно repo, сравнение с независим unit test |
| [Bandit](https://bandit.readthedocs.io/) | Python SAST | R0: собствен Python demo, report без secrets |
| [Gitleaks](https://github.com/gitleaks/gitleaks) | Откриване на секретни шаблони в Git | R0: локален TEST_ONLY_SECRET маркер, без истински ключ |
| [Trivy](https://trivy.dev/docs/latest/) | Container, filesystem и IaC scanning | R1: собствен local образ и собствен SBOM |
| [Grype](https://github.com/anchore/grype) | SCA и package vulnerability matching | R0: синтетичен package inventory |
| [Syft](https://github.com/anchore/syft) | Създаване на SBOM | R0: собствени dependency files |
| [Checkov](https://www.checkov.io/1.Welcome/What%20is%20Checkov.html) | IaC static policy analysis | R0: фиктивен Terraform пример без cloud apply |
| [kube-bench](https://github.com/aquasecurity/kube-bench) | Kubernetes CIS configuration checks | R2: само собствен cluster с писмен scope |
| [Lynis](https://github.com/CISOfy/lynis) | Linux/Unix audit и hardening препоръки | R1: собствена VM, без автоматично разрушителни поправки |
| [OpenSCAP](https://www.open-scap.org/) | Compliance и системни профили | R1: собствен system audit с read-only отчети |

## V. Reverse engineering, digital forensics и defensive malware research

| Програма | За какво служи | Ниво и първа безопасна задача |
|---|---|---|
| [Ghidra](https://ghidra-sre.org/) | Дизасемблиране, декомпилация и навигация | R0: собствен компилиран C binary и read-only анализ |
| [radare2](https://book.rada.re/) | Команден static binary analysis | R0: собствен debug и optimized executable |
| [Cutter](https://cutter.re/) | Графичен reverse engineering интерфейс | R0: същият авторски binary |
| [objdump/readelf](https://sourceware.org/binutils/docs/) | Информация за PE/ELF, секции и disassembly | R0: собствени build артефакти |
| [jadx](https://github.com/skylot/jadx) | Android DEX decompiler | R0: само собствен demo APK |
| [ILSpy](https://github.com/icsharpcode/ILSpy) | .NET assembly inspection | R0: собствен .NET учебен проект |
| [CyberChef](https://gchq.github.io/CyberChef/) | Конвертиране на bytes, encodings, checksums | R0: фиктивни данни без истински secrets |
| [YARA](https://yara.readthedocs.io/) | Pattern правила за безопасни собственоръчно създадени файлове | R0: harmless string marker, не истински malware |
| [Autopsy](https://www.autopsy.com/support/documentation/) | Disk forensics workflow | R2: synthetic disk image, не чуждо устройство |
| [Volatility 3](https://volatility3.readthedocs.io/) | Memory forensics | R3: само изрично разрешен toy memory image без credentials |
| [Velociraptor](https://docs.velociraptor.app/) | Endpoint DFIR и telemetry | R3: единствено изолирано собствено устройство с ограничен scope |
| [Plaso/log2timeline](https://plaso.readthedocs.io/) | Форензични timeline артефакти | R0: синтетични файлови metadata записи |

## VI. Monitoring, SOC и incident response

| Програма | За какво служи | Ниво и първа безопасна задача |
|---|---|---|
| [Sigma](https://sigmahq.io/) | Преносими detection правила | R0: правило за три synthetic failed login events |
| [Wazuh](https://documentation.wazuh.com/) | Endpoint monitoring и SIEM | R2: собствен учебен agent, без персонални логове |
| [Elastic Security](https://www.elastic.co/docs/solutions/security) | SIEM, investigation и dashboards | R0: import на синтетични JSON events |
| [Grafana](https://grafana.com/docs/grafana/latest/) | Метрики, табла и визуализация | R0: mock counters и без външен cloud connector |
| [osquery](https://osquery.readthedocs.io/) | SQL-подобен read-only system inventory | R1: собствена машина със съгласие |
| [Sysmon](https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon) | Windows system event telemetry | R2: собствен Windows VM, съобразно privacy политики |
| [Microsoft Defender](https://learn.microsoft.com/en-us/defender-endpoint/) | Endpoint protection и защитни сигнали | R1: собствено устройство, без изключване на защитите |
| [OpenSSL](https://www.openssl.org/docs/) | TLS, сертификати, hashes и проверка | R1: собствени локални тестови сертификати |

## VII. Специализирани инструменти с повишен риск

Следните проекти имат легитимни образователни и професионални приложения, но могат да създадат риск при неправилно използване. Курсът **не предоставя процедури за проникване в чужди системи, password cracking срещу чужди credentials, публични exploit кампании или заобикаляне на защити**.

| Програма | Допустимо приложение в курса | Ограничение |
|---|---|---|
| [Metasploit Framework](https://docs.metasploit.com/) | Концептуално разбиране на exploit frameworks, отчет и defensive mitigations | R3, реална практика само в специална разрешена лаборатория, без външни цели |
| [Greenbone / OpenVAS](https://greenbone.github.io/docs/latest/) | Управление на собствено vulnerability assessment | R3, може да е инвазивен; изричен писмен scope и ограничена среда |
| [Hashcat](https://hashcat.net/wiki/) | Теория за password storage и оценка на безопасни фиктивни hash механизми | R3, без cracking на чужди пароли или hash dumps |
| [John the Ripper](https://www.openwall.com/john/) | Учебен анализ на политики за пароли в синтетичен dataset | R3, само с изрично разрешени собствени test accounts |
| [Frida](https://frida.re/docs/home/) | Инструментация на собствен debug build | R3, не се заобикалят лицензи, anti-cheat или сигурност на чужд app |
| [MobSF](https://mobsf.github.io/docs/) | Static inspection на собствен APK/IPA | R2, никакви чужди приложения, тайни или реални акаунти |

## Практическа конфигурация за Windows 11

Първи етап без инсталация на рискови инструменти:
1. Python 3 и Git, авторска папка за лаборатория и нулев достъп до външни целеви адреси.
2. Собствен HTTP handler на 127.0.0.1 с динамичен порт; използвай unittest и browser DevTools.
3. Ако имаш изолирана VM/WSL2, разгледай Ubuntu, Wireshark и безопасни packet fixtures. WSL2 само по себе си не е място за неизвестен malware.
4. За web security използвай Burp/ZAP **само** срещу собствения локален app, с предварително проверен Context. Active scanning изисква отделен риск анализ.
5. За DevSecOps започни с Git + Semgrep/CodeQL + Trivy върху собствени файлове. Пази резултатите като статичен evidence index, без secrets.
6. Завърши с SOC synthetic events, фиктивно incident response разследване и двата финални проекта от учебната програма.

**Обща оперативна граница:** ако инструментът липсва, използвай предварително подготвен синтетичен output и отбележи, че не е имало реален run. Не се отчита успешно упражнение, ако съответният software/hardware не е бил действително използван.

## Официални стандарти и обучения

- [OWASP Top 10:2025](https://top10.owasp.org/2025/) и [OWASP Web Security Testing Guide](https://wstg.owasp.org/)
- [OWASP Mobile Application Security](https://mas.owasp.org/)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [Nmap reference guide](https://nmap.org/docs.html)
- [Wireshark documentation](https://www.wireshark.org/docs/)
- [ZAP documentation](https://www.zaproxy.org/docs/)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)

**Лицензи и наличност:** конкретните продуктови лицензи, ценови планове, поддръжка на платформи и изисквания за търговска употреба се проверяват в официалния източник преди инсталация. Списъкът е справочник, не потвърждение че софтуерът е инсталиран или работи на даденото устройство.
