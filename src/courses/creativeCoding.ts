import type { Course } from "../courses";
export const creativeCoding: Course = {
  "slug": "creative-coding-audio-midi",
  "name": "Creative Coding: WebAudio, MIDI, OSC и realtime graphics",
  "cat": "Творчество",
  "level": "Средно ниво",
  "summary": "Характерният за DYRAXIUM курс за звук, ритъм, MIDI контролери, OSC съобщения, GLSL шейдъри, аудио-визуална синхронизация и оптимизация на графики.",
  "outcomes": [
    "Разграничаваш аудио сигнал, sample rate и amplitude от MIDI събития",
    "Изграждаш стабилен WebAudio graph без излишно CPU натоварване",
    "Управляваш контролери с MIDI/OSC mapping и permissions",
    "Свързваш визуализации към аудио с reduced-motion и performance бюджет"
  ],
  "prereq": [
    "JavaScript за уеб",
    "Шейдъри GLSL",
    "Компютърни мрежи"
  ],
  "tools": [
    "Съвременен браузър с WebAudio",
    "Node.js",
    "Web MIDI API при поддръжка",
    "Локален WebSocket/UDP инструмент по желание"
  ],
  "modules": [
    {
      "t": "Звук като данни и време",
      "goal": "Обясняваш sample frames, честота и latency с измерими единици.",
      "l": [
        [
          "Sample rate, frames и PCM",
          85,
          "l"
        ],
        [
          "Waveforms, frequency и Fourier transform",
          85,
          "l"
        ],
        [
          "Latency, buffers и audio glitches",
          85,
          "l"
        ]
      ]
    },
    {
      "t": "WebAudio graph и безопасно възпроизвеждане",
      "goal": "Изграждаш клиентски аудио поток с controls и предвидимо поведение.",
      "l": [
        [
          "AudioContext, oscillator и gain",
          85,
          "l"
        ],
        [
          "Filters, EQ и динамика",
          85,
          "l"
        ],
        [
          "AnalyserNode, RMS и meters",
          85,
          "l"
        ],
        [
          "Тест: WebAudio graph и безопасно възпроизвеждане",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "MIDI събития и controllers",
      "goal": "Четеш и изпращаш събития безопасно и обработваш reconnect.",
      "l": [
        [
          "MIDI bytes: note, CC, channel и velocity",
          85,
          "l"
        ],
        [
          "Web MIDI API, permissions и device enumeration",
          85,
          "l"
        ],
        [
          "Controller mapping, learn mode и conflict resolution",
          85,
          "l"
        ]
      ]
    },
    {
      "t": "OSC и комуникация в локална мрежа",
      "goal": "Разграничаваш адресирани съобщения, транспорта и clock drift.",
      "l": [
        [
          "OSC address patterns, type tags и bundles",
          85,
          "l"
        ],
        [
          "UDP loss, jitter и sequencing",
          85,
          "l"
        ],
        [
          "Beat clock, tempo и синхронизация",
          85,
          "l"
        ],
        [
          "Тест: OSC и комуникация в локална мрежа",
          40,
          "q"
        ]
      ]
    },
    {
      "t": "Realtime graphics и GLSL",
      "goal": "Изграждаш графика, която реагира на звук, без да променя физиката на приложението.",
      "l": [
        [
          "Shaders, uniforms и coordinate spaces",
          85,
          "l"
        ],
        [
          "GPU budget, frame pacing и reduced motion",
          85,
          "l"
        ],
        [
          "Audio-reactive visuals без обратна зависимост",
          85,
          "l"
        ]
      ]
    },
    {
      "t": "Финален аудио-визуален инструмент",
      "goal": "Доставяш интерактивен prototype с tests, експлоатационни ограничения и лесен reset.",
      "l": [
        [
          "Архитектура: audio, control, rendering",
          85,
          "l"
        ],
        [
          "Accessibility, safety и user consent",
          85,
          "l"
        ],
        [
          "Packaging, offline build и performance report",
          85,
          "l"
        ],
        [
          "Тест: Финален аудио-визуален инструмент",
          40,
          "q"
        ],
        [
          "Финален проект: DYRAXIUM Audio-Reactive Visual Studio",
          270,
          "p"
        ]
      ]
    }
  ]
};
