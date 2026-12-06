import type { Course } from "../courses";
export const cloudNative: Course = {
  "slug": "docker-cicd-cloud-native",
  "name": "Docker, CI/CD и cloud-native основи",
  "cat": "Софтуер",
  "level": "Средно ниво",
  "summary": "Практично изграждане на контейнери, безопасни CI pipelines, registry workflows, Kubernetes концепции, observability и възстановими deployment процеси.",
  "outcomes": [
    "Разграничаваш image, container, registry и volume",
    "Строиш минимален, възпроизводим и непривилегирован image",
    "Проектираш CI/CD със сигурни permissions и exact SHA артефакти",
    "Обясняваш Kubernetes workload, networking и observability с измерими критерии"
  ],
  "prereq": [
    "Git, testing и професионален workflow",
    "Компютърни мрежи",
    "Linux терминал"
  ],
  "tools": [
    "Docker Engine или Podman (по желание)",
    "Git и GitHub Actions",
    "YAML валидатор",
    "Python 3"
  ],
  "modules": [
    {
      "t": "Контейнерите отвътре",
      "goal": "Моделираш процеси, namespace изолация и image lifecycle с реални ограничения.",
      "l": [
        [
          "Image, container и filesystem layers",
          95,
          "l"
        ],
        [
          "Namespaces, cgroups и security boundary",
          95,
          "l"
        ],
        [
          "Volumes, bind mounts и durable state",
          95,
          "l"
        ]
      ]
    },
    {
      "t": "Dockerfile и Compose",
      "goal": "Изграждаш възпроизводима локална среда с минимални привилегии.",
      "l": [
        [
          "Dockerfile, cache и multi-stage builds",
          95,
          "l"
        ],
        [
          "Non-root user, read-only FS и healthcheck",
          95,
          "l"
        ],
        [
          "Compose services, networks и dependency readiness",
          95,
          "l"
        ],
        [
          "Тест: Dockerfile и Compose",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "CI/CD като проверяем процес",
      "goal": "Публикуваш само артефакти, които са свързани с конкретния изходен commit.",
      "l": [
        [
          "CI pipeline: lint, tests, build и artifact",
          95,
          "l"
        ],
        [
          "Dependency provenance, pinned actions и SBOM",
          95,
          "l"
        ],
        [
          "Environments, approvals и rollback",
          95,
          "l"
        ]
      ]
    },
    {
      "t": "Kubernetes концепции и ограничения",
      "goal": "Обясняваш controller reconciliation, workload и мрежовите обекти без да се преструваш на cluster operator.",
      "l": [
        [
          "Pods, Deployments и declarative reconciliation",
          95,
          "l"
        ],
        [
          "Services, DNS, ingress и network policies",
          95,
          "l"
        ],
        [
          "ConfigMaps, Secrets и persistent storage",
          95,
          "l"
        ],
        [
          "Тест: Kubernetes концепции и ограничения",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Наблюдаемост и production readiness",
      "goal": "Свързваш измерванията с конкретно поведение и ясно формулиран service-level договор.",
      "l": [
        [
          "Logs, metrics, traces и correlation IDs",
          95,
          "l"
        ],
        [
          "SLI, SLO, error budgets и alerting",
          95,
          "l"
        ],
        [
          "Capacity planning, backups и chaos drills",
          95,
          "l"
        ]
      ]
    },
    {
      "t": "Delivery pipeline с минимален риск",
      "goal": "Завършваш проект с reproducible build, преглед на опасностите и възстановим deploy.",
      "l": [
        [
          "Release artifact и provenance manifest",
          95,
          "l"
        ],
        [
          "Canary, blue-green и progressive rollout",
          95,
          "l"
        ],
        [
          "Runbook, incident и postmortem",
          95,
          "l"
        ],
        [
          "Тест: Delivery pipeline с минимален риск",
          40,
          "q"
        ],
        [
          "Финален проект: Production-like CI/CD sandbox",
          420,
          "p"
        ]
      ]
    }
  ]
};
