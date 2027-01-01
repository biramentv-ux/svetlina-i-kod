/** Active P1 first-edition courses; separate from P2 plans. */
export const availableAcademicCourses = [
  {
    "phase": "P1",
    "slug": "creative-coding-audio-midi",
    "title": "Creative Coding: WebAudio, MIDI, OSC и realtime graphics",
    "hours": "32 ч 0 мин",
    "status": "first-edition"
  },
  {
    "phase": "P1",
    "slug": "data-engineering-pipelines",
    "title": "Data Engineering: надеждни офлайн тръбопроводи",
    "hours": "42 ч 10 мин",
    "status": "first-edition"
  },
  {
    "phase": "P1",
    "slug": "diskretna-matematika-programisti",
    "title": "Дискретна математика за програмисти",
    "hours": "31 ч 0 мин",
    "status": "first-edition"
  },
  {
    "phase": "P1",
    "slug": "docker-cicd-cloud-native",
    "title": "Docker, CI/CD и cloud-native основи",
    "hours": "37 ч 30 мин",
    "status": "first-edition"
  },
  {
    "phase": "P1",
    "slug": "machine-learning-engineering",
    "title": "Machine Learning Engineering: от данни до надежден модел",
    "hours": "51 ч 50 мин",
    "status": "first-edition"
  },
  {
    "phase": "P1",
    "slug": "operating-systems-praktika",
    "title": "Operating Systems: процеси, памет и системни интерфейси",
    "hours": "45 ч 40 мин",
    "status": "first-edition"
  },
  {
    "phase": "P1",
    "slug": "rag-agent-evaluation",
    "title": "RAG, AI агенти и Evaluation Engineering",
    "hours": "38 ч 10 мин",
    "status": "first-edition"
  }
] as const;
/** Active P2 first-edition specializations; remaining P2 items stay planned. */
export const availableP2Courses = [
  {
    "phase": "P2",
    "slug": "mobilni-prilozheniya-offline",
    "title": "Мобилни приложения: офлайн клиент с React Native и Flutter",
    "hours": "37 ч 0 мин",
    "status": "first-edition"
  },
  {
    "phase": "P2",
    "slug": "distributed-systems-praktika",
    "title": "Distributed Systems: репликация, консистентност и toy KV",
    "hours": "44 ч 0 мин",
    "status": "first-edition"
  },
  {
    "phase": "P2",
    "slug": "computer-vision-praktika",
    "title": "Computer Vision: локален класификатор и измерими метрики",
    "hours": "48 ч 0 мин",
    "status": "first-edition"
  }
] as const;
export const plannedSpecializations = [
  {
    "phase": "P2",
    "title": "Desktop приложения с Tauri"
  },
  {
    "phase": "P2",
    "title": "Embedded системи с ESP32 / Pico"
  },
  {
    "phase": "P2",
    "title": "WebGPU и realtime graphics"
  },
  {
    "phase": "P2",
    "title": "GPU compute и ускорители"
  },
  {
    "phase": "P2",
    "title": "Compilers, interpreters и AST"
  },
  {
    "phase": "P2",
    "title": "Observability и OpenTelemetry"
  },
  {
    "phase": "P2",
    "title": "Platform Engineering"
  },
  {
    "phase": "P2",
    "title": "Privacy Engineering"
  },
  {
    "phase": "P2",
    "title": "Digital Signal Processing"
  },
  {
    "phase": "P2",
    "title": "Audio DSP"
  },
  {
    "phase": "P2",
    "title": "Generative Graphics"
  },
  {
    "phase": "P2",
    "title": "Game Engines и физика"
  },
  {
    "phase": "P2",
    "title": "Network Programming с Rust/C"
  }
] as const;
