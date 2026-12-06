import type { Course } from "../courses";
export const operatingSystems: Course = {
  "slug": "operating-systems-praktika",
  "name": "Operating Systems: процеси, памет и системни интерфейси",
  "cat": "Програмиране",
  "level": "Средно – напреднало ниво",
  "summary": "Практично разбиране на процеси, нишки, scheduler, virtual memory, файлови системи, IPC и системни извиквания с безопасни локални симулатори.",
  "outcomes": [
    "Разграничаваш процес, нишка, system call и kernel privilege",
    "Обясняваш preemption, locking и deadlocks",
    "Моделираш виртуална памет и файлови метаданни",
    "Избираш безопасен IPC и измерваш performance и failure behavior"
  ],
  "prereq": [
    "C или Rust от нулата",
    "Компютърни мрежи",
    "Алгоритми и структури от данни"
  ],
  "tools": [
    "Linux shell или WSL",
    "Python 3",
    "C компилатор или Rust toolchain",
    "strace по желание"
  ],
  "modules": [
    {
      "t": "Kernel, процеси и system calls",
      "goal": "Разбираш границата между потребителска програма и операционна система.",
      "l": [
        [
          "User mode, kernel mode и граници на права",
          115,
          "l"
        ],
        [
          "Process creation, fork, exec и wait",
          115,
          "l"
        ],
        [
          "Process states, zombies и resource lifetime",
          115,
          "l"
        ]
      ]
    },
    {
      "t": "Планиране и многозадачност",
      "goal": "Оценяваш scheduler компромиси с измерими метрики.",
      "l": [
        [
          "CPU scheduling: FCFS, SJF и Round Robin",
          115,
          "l"
        ],
        [
          "Context switch, preemption и fairness",
          115,
          "l"
        ],
        [
          "Realtime scheduling и deadlines",
          115,
          "l"
        ],
        [
          "Тест: Планиране и многозадачност",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Нишки и синхронизация",
      "goal": "Познаваш причините за race conditions и инвариантите на защитено споделено състояние.",
      "l": [
        [
          "Threads, shared state и data races",
          115,
          "l"
        ],
        [
          "Mutex, semaphore и condition variable",
          115,
          "l"
        ],
        [
          "Deadlock, starvation и lock ordering",
          115,
          "l"
        ]
      ]
    },
    {
      "t": "Виртуална памет и управление на ресурси",
      "goal": "Моделираш адресни пространства, страници и компромиси на кеширане.",
      "l": [
        [
          "Virtual address, page table и TLB",
          115,
          "l"
        ],
        [
          "Demand paging и page replacement",
          115,
          "l"
        ],
        [
          "Heap, stack, mmap и copy-on-write",
          115,
          "l"
        ],
        [
          "Тест: Виртуална памет и управление на ресурси",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Файлови системи и I/O",
      "goal": "Разбираш descriptors, buffering, durability и възстановяване при отказ.",
      "l": [
        [
          "File descriptors, offsets и errors",
          115,
          "l"
        ],
        [
          "Inodes, hardlinks, symlinks и permissions",
          115,
          "l"
        ],
        [
          "Buffering, fsync, atomic rename и crash recovery",
          115,
          "l"
        ]
      ]
    },
    {
      "t": "IPC, изолация и наблюдаемост",
      "goal": "Свързваш процесите по безопасни канали и различаваш контейнери от виртуални машини.",
      "l": [
        [
          "Pipes, queues и Unix sockets",
          115,
          "l"
        ],
        [
          "Containers, namespaces и cgroups",
          115,
          "l"
        ],
        [
          "Metrics, tracing и performance budgets",
          115,
          "l"
        ],
        [
          "Тест: IPC, изолация и наблюдаемост",
          40,
          "q"
        ],
        [
          "Финален проект: симулатор на OS scheduler и памет",
          550,
          "p"
        ]
      ]
    }
  ]
};
