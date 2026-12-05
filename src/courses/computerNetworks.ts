import type { Course } from "../courses";
export const computerNetworks: Course = {
  "slug": "kompyutarni-mrezhi",
  "name": "Компютърни мрежи от нулата",
  "cat": "Програмиране",
  "level": "Начално – средно ниво",
  "summary": "Разбираш Ethernet, IP, routing, TCP/UDP, DNS, HTTP, TLS и sockets чрез безопасни локални лаборатории с curl, dig, ss и Wireshark.",
  "outcomes": [
    "Разчиташ адреси, маски, маршрути и протоколни нива",
    "Диагностицираш TCP, DNS и HTTP със стандартни локални инструменти",
    "Реализираш клиент и сървър със sockets",
    "Разграничаваш локални наблюдения от предположения за публична мрежа"
  ],
  "prereq": [
    "Програмиране от нулата",
    "Linux команден ред или аналог на Windows"
  ],
  "tools": [
    "Python 3",
    "curl",
    "dig/nslookup",
    "ss/netstat",
    "Wireshark с локален capture"
  ],
  "modules": [
    {
      "t": "Битове, канали и Ethernet",
      "goal": "Обясняваш слоя за връзка и границите на физическата комуникация.",
      "l": [
        [
          "От битове до frames и MTU",
          75,
          "l"
        ],
        [
          "MAC адреси, комутатори и broadcast domains",
          75,
          "l"
        ],
        [
          "ARP и IPv6 Neighbor Discovery",
          75,
          "l"
        ],
        [
          "VLAN, duplex и граници на link layer",
          75,
          "l"
        ]
      ]
    },
    {
      "t": "IP адреси, subnet-и и routing",
      "goal": "Изчисляваш пътища, а не наизустяваш маски.",
      "l": [
        [
          "IPv4, CIDR и subnetting",
          75,
          "l"
        ],
        [
          "IPv6, префикси и link-local",
          75,
          "l"
        ],
        [
          "Routing table, default gateway и longest prefix match",
          75,
          "l"
        ],
        [
          "NAT, port mapping и state tables",
          75,
          "l"
        ],
        [
          "Тест: IP адреси, subnet-и и routing",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "TCP, UDP и транспортна надеждност",
      "goal": "Различаваш latency, throughput и правила за доставка.",
      "l": [
        [
          "TCP handshake, sequence numbers и ACK",
          75,
          "l"
        ],
        [
          "UDP, datagrams и подходящи приложения",
          75,
          "l"
        ],
        [
          "Flow control, congestion control и buffers",
          75,
          "l"
        ],
        [
          "Ports, sockets, TIME_WAIT и reconnect",
          75,
          "l"
        ]
      ]
    },
    {
      "t": "DNS, HTTP и TLS",
      "goal": "Следваш пътя от име и URL до защитена заявка.",
      "l": [
        [
          "DNS записи, caching и resolver",
          75,
          "l"
        ],
        [
          "HTTP requests, methods, headers и кеш",
          75,
          "l"
        ],
        [
          "TLS handshake, сертификати и доверие",
          75,
          "l"
        ],
        [
          "HTTP/2, HTTP/3 и proxy/CDN",
          75,
          "l"
        ],
        [
          "Тест: DNS, HTTP и TLS",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Мрежова диагностика",
      "goal": "Поставяш хипотеза и я проверяваш с локални инструментални данни.",
      "l": [
        [
          "curl, dig и ss: системна диагноза",
          75,
          "l"
        ],
        [
          "Wireshark, tcpdump и етични capture практики",
          75,
          "l"
        ],
        [
          "Socket API: свой локален протокол",
          75,
          "l"
        ],
        [
          "Latency, jitter и packet loss: измерване без заблуди",
          75,
          "l"
        ]
      ]
    },
    {
      "t": "Проект: мрежов диагностичен инструмент",
      "goal": "Събираш знанията в безопасно приложение за диагностика на собствени услуги.",
      "l": [
        [
          "Дизайн на диагностичен отчет",
          75,
          "l"
        ],
        [
          "Retry, timeout и ограничение на натоварването",
          75,
          "l"
        ],
        [
          "Междуплатформени мрежови инструменти",
          75,
          "l"
        ],
        [
          "Проверка с умишлено нарушени условия",
          75,
          "l"
        ],
        [
          "Тест: Проект: мрежов диагностичен инструмент",
          40,
          "q"
        ],
        [
          "Финален проект: Local Network Diagnostics Lab",
          300,
          "p"
        ]
      ]
    }
  ]
};
