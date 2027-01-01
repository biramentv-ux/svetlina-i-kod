/** Interface language packs. Full course Markdown and quizzes remain in Bulgarian until translated. */
export type Language = "bg" | "en" | "ru" | "es";
export const LANGUAGE_KEY = "sk-language";
export const LANGUAGES: ReadonlyArray<{code:Language;label:string}> = [
 {code:"bg",label:"Български"}, {code:"en",label:"English"}, {code:"ru",label:"Русский"}, {code:"es",label:"Español"}
];
const dictionary: Record<string, Partial<Record<Language,string>>> = {
  "DJ продуциране и звук": {
    "en": "DJ production and sound",
    "ru": "DJ-продакшн и звук",
    "es": "Producción DJ y sonido"
  },
  "От бийт, мелодия и sound design до Ableton, Serato, FL Studio, микс, master, DJ сет и релийз, с реална браузърна аудио лаборатория.": {
    "en": "From beats, melodies and sound design to Ableton, Serato, FL Studio, mixing, mastering, DJ sets and releases, with an interactive browser audio lab.",
    "ru": "От битов, мелодий и саунд-дизайна до Ableton, Serato, FL Studio, сведения, мастеринга, DJ-сетов и релизов с интерактивной браузерной аудиолабораторией.",
    "es": "De beats, melodías y diseño sonoro a Ableton, Serato, FL Studio, mezcla, masterización, sesiones DJ y lanzamientos, con un laboratorio de audio interactivo en el navegador."
  },
  "Осем посоки. Избери откъде да тръгнеш.": {
    "en": "Eight paths. Choose where to begin.",
    "ru": "Восемь направлений. Выбери, с чего начать.",
    "es": "Ocho caminos. Elige por dónde empezar."
  },
  "Отвори интерактивната аудио лаборатория": {
    "en": "Open the interactive audio lab",
    "ru": "Открыть интерактивную аудиолабораторию",
    "es": "Abrir el laboratorio de audio interactivo"
  },
  "Език": {
    "en": "Language",
    "ru": "Язык",
    "es": "Idioma"
  },
  "DYRAXIUM": {
    "en": "DYRAXIUM",
    "ru": "DYRAXIUM",
    "es": "DYRAXIUM"
  },
  "DYRAXIUM – безплатна школа": {
    "en": "DYRAXIUM – free school",
    "ru": "DYRAXIUM – бесплатная школа",
    "es": "DYRAXIUM – escuela gratuita"
  },
  "Безплатна школа на български за VJ, програмиране, изкуствен интелект и reverse engineering": {
    "en": "Free school for VJ, programming, artificial intelligence and reverse engineering",
    "ru": "Бесплатная школа по виджеингу, программированию, искусственному интеллекту и реверс-инжинирингу",
    "es": "Escuela gratuita de VJ, programación, inteligencia artificial e ingeniería inversa"
  },
  "Курсове": {
    "en": "Courses",
    "ru": "Курсы",
    "es": "Cursos"
  },
  "курса": {
    "en": "courses",
    "ru": "курсов",
    "es": "cursos"
  },
  "урока": {
    "en": "lessons",
    "ru": "уроков",
    "es": "lecciones"
  },
  "модула": {
    "en": "modules",
    "ru": "модулей",
    "es": "módulos"
  },
  "материал": {
    "en": "material",
    "ru": "материалов",
    "es": "material"
  },
  "завинаги": {
    "en": "forever",
    "ru": "навсегда",
    "es": "para siempre"
  },
  "Всички": {
    "en": "All",
    "ru": "Все",
    "es": "Todos"
  },
  "Основи": {
    "en": "Basics",
    "ru": "Основы",
    "es": "Fundamentos"
  },
  "Програмиране": {
    "en": "Programming",
    "ru": "Программирование",
    "es": "Programación"
  },
  "Софтуер": {
    "en": "Software",
    "ru": "Программы",
    "es": "Software"
  },
  "Сцена": {
    "en": "Live performance",
    "ru": "Сцена",
    "es": "Escenario"
  },
  "Творчество": {
    "en": "Creative",
    "ru": "Творчество",
    "es": "Creatividad"
  },
  "Архив": {
    "en": "Archive",
    "ru": "Архив",
    "es": "Archivo"
  },
  "ИИ и анализ": {
    "en": "AI and analysis",
    "ru": "ИИ и анализ",
    "es": "IA y análisis"
  },
  "Уеб и игри": {
    "en": "Web and games",
    "ru": "Веб и игры",
    "es": "Web y juegos"
  },
  "Начинаещи": {
    "en": "Beginner",
    "ru": "Начальный",
    "es": "Principiante"
  },
  "Напреднали": {
    "en": "Advanced",
    "ru": "Продвинутый",
    "es": "Avanzado"
  },
  "Незапочнати": {
    "en": "Not started",
    "ru": "Не начаты",
    "es": "Sin empezar"
  },
  "В процес": {
    "en": "In progress",
    "ru": "В процессе",
    "es": "En curso"
  },
  "Завършени": {
    "en": "Completed",
    "ru": "Завершены",
    "es": "Completados"
  },
  "С видео": {
    "en": "With video",
    "ru": "С видео",
    "es": "Con vídeo"
  },
  "Пътеки": {
    "en": "Learning paths",
    "ru": "Направления",
    "es": "Itinerarios"
  },
  "Въпроси": {
    "en": "Questions",
    "ru": "Вопросы",
    "es": "Preguntas"
  },
  "Моят напредък": {
    "en": "My progress",
    "ru": "Мой прогресс",
    "es": "Mi progreso"
  },
  "Код": {
    "en": "Code",
    "ru": "Код",
    "es": "Código"
  },
  "Търсене": {
    "en": "Search",
    "ru": "Поиск",
    "es": "Buscar"
  },
  "Школата": {
    "en": "The school",
    "ru": "Школа",
    "es": "La escuela"
  },
  "Всички курсове": {
    "en": "All courses",
    "ru": "Все курсы",
    "es": "Todos los cursos"
  },
  "← Всички курсове": {
    "en": "← All courses",
    "ru": "← Все курсы",
    "es": "← Todos los cursos"
  },
  "Преговор с карти": {
    "en": "Flashcard review",
    "ru": "Повторение по карточкам",
    "es": "Repaso con tarjetas"
  },
  "Клавишни комбинации": {
    "en": "Keyboard shortcuts",
    "ru": "Горячие клавиши",
    "es": "Atajos de teclado"
  },
  "Изходен код (GitHub)": {
    "en": "Source code (GitHub)",
    "ru": "Исходный код (GitHub)",
    "es": "Código fuente (GitHub)"
  },
  "Към съдържанието": {
    "en": "Skip to content",
    "ru": "Перейти к содержимому",
    "es": "Ir al contenido"
  },
  "DYRAXIUM – начало": {
    "en": "DYRAXIUM – home",
    "ru": "DYRAXIUM – главная",
    "es": "DYRAXIUM – inicio"
  },
  "Основна навигация": {
    "en": "Main navigation",
    "ru": "Основная навигация",
    "es": "Navegación principal"
  },
  "Търсене в курсове и уроци": {
    "en": "Search courses and lessons",
    "ru": "Поиск по курсам и урокам",
    "es": "Buscar cursos y lecciones"
  },
  "Търси курс или урок…": {
    "en": "Search for a course or lesson…",
    "ru": "Поиск курса или урока…",
    "es": "Buscar un curso o lección…"
  },
  "Търси курс или урок": {
    "en": "Search for a course or lesson",
    "ru": "Поиск курса или урока",
    "es": "Buscar un curso o lección"
  },
  "Затвори търсенето": {
    "en": "Close search",
    "ru": "Закрыть поиск",
    "es": "Cerrar búsqueda"
  },
  "Нищо не намерих. Опитай с друга дума.": {
    "en": "No results. Try a different keyword.",
    "ru": "Ничего не найдено. Попробуйте другое слово.",
    "es": "Sin resultados. Prueba otra palabra."
  },
  "Включи светла тема": {
    "en": "Enable light theme",
    "ru": "Включить светлую тему",
    "es": "Activar tema claro"
  },
  "Включи тъмна тема": {
    "en": "Enable dark theme",
    "ru": "Включить тёмную тему",
    "es": "Activar tema oscuro"
  },
  "Свири със светлина.": {
    "en": "Play with light.",
    "ru": "Играй светом.",
    "es": "Juega con la luz."
  },
  "Мисли с код.": {
    "en": "Think in code.",
    "ru": "Думай кодом.",
    "es": "Piensa en código."
  },
  "Към курсовете": {
    "en": "Browse courses",
    "ru": "К курсам",
    "es": "Ver cursos"
  },
  "Избери пътека": {
    "en": "Choose a path",
    "ru": "Выбрать направление",
    "es": "Elegir itinerario"
  },
  "Без абонамент · без регистрация · без такси": {
    "en": "No subscription · no sign-up · no fees",
    "ru": "Без подписки · без регистрации · без оплаты",
    "es": "Sin suscripción · sin registro · sin pagos"
  },
  "Продължи оттам, докъдето стигна": {
    "en": "Continue where you left off",
    "ru": "Продолжить с того же места",
    "es": "Continúa donde lo dejaste"
  },
  "Продължи": {
    "en": "Continue",
    "ru": "Продолжить",
    "es": "Continuar"
  },
  "Какво получаваш": {
    "en": "What you get",
    "ru": "Что вы получите",
    "es": "Qué encontrarás"
  },
  "Учиш като в истинско студио – с текст, ръце и проверка.": {
    "en": "Learn like in a real studio, with reading, practice and feedback.",
    "ru": "Учись как в настоящей студии: теория, практика и проверка.",
    "es": "Aprende como en un estudio real, con teoría, práctica y revisión."
  },
  "Четири посоки. Избери откъде да тръгнеш.": {
    "en": "Six paths. Choose where to begin.",
    "ru": "Шесть направлений. Выбери, с чего начать.",
    "es": "Seis itinerarios. Elige por dónde empezar."
  },
  "Започни от първия": {
    "en": "Start with the first",
    "ru": "Начни с первого",
    "es": "Empieza por el primero"
  },
  "Цена": {
    "en": "Price",
    "ru": "Цена",
    "es": "Precio"
  },
  "0 лв.": {
    "en": "Free",
    "ru": "Бесплатно",
    "es": "Gratis"
  },
  "Започни сега": {
    "en": "Start now",
    "ru": "Начать сейчас",
    "es": "Empezar ahora"
  },
  "Често задавани въпроси": {
    "en": "Frequently asked questions",
    "ru": "Частые вопросы",
    "es": "Preguntas frecuentes"
  },
  "Каталог": {
    "en": "Catalog",
    "ru": "Каталог",
    "es": "Catálogo"
  },
  "Напредък": {
    "en": "Progress",
    "ru": "Прогресс",
    "es": "Progreso"
  },
  "Категория": {
    "en": "Category",
    "ru": "Категория",
    "es": "Categoría"
  },
  "Филтрирай курсовете…": {
    "en": "Filter courses…",
    "ru": "Фильтр курсов…",
    "es": "Filtrar cursos…"
  },
  "Филтрирай курсовете": {
    "en": "Filter courses",
    "ru": "Фильтр курсов",
    "es": "Filtrar cursos"
  },
  "Няма курсове по тези критерии. Опитай търсенето горе – то намира и отделни уроци.": {
    "en": "No courses match these filters. Try searching for individual lessons above.",
    "ru": "По этим критериям курсы не найдены. Попробуйте поиск по отдельным урокам.",
    "es": "No hay cursos con estos filtros. Prueba a buscar lecciones individuales."
  },
  "Започни курса": {
    "en": "Start course",
    "ru": "Начать курс",
    "es": "Comenzar curso"
  },
  "Прегледай отново": {
    "en": "Review again",
    "ru": "Просмотреть снова",
    "es": "Volver a revisar"
  },
  "Твоят напредък": {
    "en": "Your progress",
    "ru": "Ваш прогресс",
    "es": "Tu progreso"
  },
  "Вземи удостоверение": {
    "en": "Get certificate",
    "ru": "Получить сертификат",
    "es": "Obtener certificado"
  },
  "Програма": {
    "en": "Curriculum",
    "ru": "Программа",
    "es": "Programa"
  },
  "Модул": {
    "en": "Module",
    "ru": "Модуль",
    "es": "Módulo"
  },
  "Урок": {
    "en": "Lesson",
    "ru": "Урок",
    "es": "Lección"
  },
  "Упражнение": {
    "en": "Exercise",
    "ru": "Упражнение",
    "es": "Ejercicio"
  },
  "Проект": {
    "en": "Project",
    "ru": "Проект",
    "es": "Proyecto"
  },
  "Тест": {
    "en": "Quiz",
    "ru": "Тест",
    "es": "Prueba"
  },
  "мин": {
    "en": "min",
    "ru": "min",
    "es": "min"
  },
  "▶ видео": {
    "en": "▶ video",
    "ru": "▶ видео",
    "es": "▶ vídeo"
  },
  "Какво ще можеш": {
    "en": "What you'll learn",
    "ru": "Чему вы научитесь",
    "es": "Qué aprenderás"
  },
  "Какво трябва да имаш": {
    "en": "Prerequisites",
    "ru": "Что потребуется",
    "es": "Requisitos"
  },
  "Инструменти": {
    "en": "Tools",
    "ru": "Инструменты",
    "es": "Herramientas"
  },
  "Следващ курс": {
    "en": "Next course",
    "ru": "Следующий курс",
    "es": "Siguiente curso"
  },
  "Ключови точки": {
    "en": "Key points",
    "ru": "Ключевые моменты",
    "es": "Puntos clave"
  },
  "Задача": {
    "en": "Task",
    "ru": "Задание",
    "es": "Tarea"
  },
  "Пълният текст на този урок се подготвя.": {
    "en": "The full lesson is being prepared.",
    "ru": "Полный текст урока готовится.",
    "es": "Se está preparando la lección completa."
  },
  "Завърших урока": {
    "en": "I've finished the lesson",
    "ru": "Я закончил урок",
    "es": "He terminado la lección"
  },
  "Към следващия урок": {
    "en": "Next lesson",
    "ru": "Следующий урок",
    "es": "Siguiente lección"
  },
  "Провери отговорите": {
    "en": "Check answers",
    "ru": "Проверить ответы",
    "es": "Comprobar respuestas"
  },
  "Опитай отново": {
    "en": "Try again",
    "ru": "Попробовать снова",
    "es": "Intentar de nuevo"
  },
  "Слушай урока": {
    "en": "Listen to the lesson",
    "ru": "Слушать урок",
    "es": "Escuchar lección"
  },
  "Пауза": {
    "en": "Pause",
    "ru": "Пауза",
    "es": "Pausa"
  },
  "Скорост": {
    "en": "Speed",
    "ru": "Скорость",
    "es": "Velocidad"
  },
  "Скорост на четене": {
    "en": "Reading speed",
    "ru": "Скорость чтения",
    "es": "Velocidad de lectura"
  },
  "Глас": {
    "en": "Voice",
    "ru": "Голос",
    "es": "Voz"
  },
  "Предишен абзац": {
    "en": "Previous paragraph",
    "ru": "Предыдущий абзац",
    "es": "Párrafo anterior"
  },
  "Следващ абзац": {
    "en": "Next paragraph",
    "ru": "Следующий абзац",
    "es": "Párrafo siguiente"
  },
  "Спри слушането": {
    "en": "Stop listening",
    "ru": "Остановить чтение",
    "es": "Detener lectura"
  },
  "Чете се с гласа на твоето устройство. Блоковете с код и таблиците се пропускат.": {
    "en": "Read aloud using your device's voice. Code blocks and tables are skipped.",
    "ru": "Чтение голосом устройства. Блоки кода и таблицы пропускаются.",
    "es": "Se lee con la voz del dispositivo. Se omiten bloques de código y tablas."
  },
  "Съдържание на урока": {
    "en": "Lesson contents",
    "ru": "Содержание урока",
    "es": "Contenido de la lección"
  },
  "Допълнителни материали": {
    "en": "Additional resources",
    "ru": "Дополнительные материалы",
    "es": "Material adicional"
  },
  "Официални материали от създателите на софтуера (на английски).": {
    "en": "Official resources from the software creators (in English).",
    "ru": "Официальные материалы разработчиков программ (на английском).",
    "es": "Material oficial de los creadores del software (en inglés)."
  },
  "← Предишен урок": {
    "en": "← Previous lesson",
    "ru": "← Предыдущий урок",
    "es": "← Lección anterior"
  },
  "В този урок": {
    "en": "In this lesson",
    "ru": "В этом уроке",
    "es": "En esta lección"
  },
  "Завършен": {
    "en": "Completed",
    "ru": "Завершено",
    "es": "Completado"
  },
  "Последен урок": {
    "en": "Last lesson",
    "ru": "Последний урок",
    "es": "Última lección"
  },
  "Завърших курса": {
    "en": "I've completed the course",
    "ru": "Я закончил курс",
    "es": "He terminado el curso"
  },
  "Завърших – следващ урок": {
    "en": "Finished – next lesson",
    "ru": "Готово – следующий урок",
    "es": "Terminado – siguiente lección"
  },
  "Видеото не се зарежда в този изглед. То се възпроизвежда на живия сайт.": {
    "en": "Video unavailable in this view. Play it on the live site.",
    "ru": "Видео недоступно здесь. Откройте его на сайте.",
    "es": "El vídeo no está disponible aquí. Ábrelo en el sitio web."
  },
  "Отвори на живия сайт": {
    "en": "Open on live site",
    "ru": "Открыть на сайте",
    "es": "Abrir en el sitio web"
  },
  "Текстов вариант на видеото": {
    "en": "Text version of the video",
    "ru": "Текстовая версия видео",
    "es": "Versión en texto del vídeo"
  },
  "Затвори": {
    "en": "Close",
    "ru": "Закрыть",
    "es": "Cerrar"
  },
  "Предишен и следващ урок": {
    "en": "Previous and next lesson",
    "ru": "Предыдущий и следующий урок",
    "es": "Lección anterior y siguiente"
  },
  "Светла или тъмна тема": {
    "en": "Light or dark theme",
    "ru": "Светлая или тёмная тема",
    "es": "Tema claro u oscuro"
  },
  "Тази помощ": {
    "en": "This help",
    "ru": "Эта справка",
    "es": "Esta ayuda"
  },
  "← Начало": {
    "en": "← Home",
    "ru": "← Главная",
    "es": "← Inicio"
  },
  "Само в твоя браузър": {
    "en": "Only in your browser",
    "ru": "Только в вашем браузере",
    "es": "Solo en tu navegador"
  },
  "Преговор": {
    "en": "Review",
    "ru": "Повторение",
    "es": "Repaso"
  },
  "Повтори въпросите и уроците, които са за днес": {
    "en": "Review today's questions and lessons",
    "ru": "Повторите сегодняшние вопросы и уроки",
    "es": "Repasa las preguntas y lecciones de hoy"
  },
  "Активност": {
    "en": "Activity",
    "ru": "Активность",
    "es": "Actividad"
  },
  "Избери курс": {
    "en": "Choose course",
    "ru": "Выбрать курс",
    "es": "Elegir curso"
  },
  "Отметки": {
    "en": "Bookmarks",
    "ru": "Закладки",
    "es": "Marcadores"
  },
  "Премахни": {
    "en": "Remove",
    "ru": "Удалить",
    "es": "Quitar"
  },
  "Бележки": {
    "en": "Notes",
    "ru": "Заметки",
    "es": "Notas"
  },
  "Свали бележките (.md)": {
    "en": "Download notes (.md)",
    "ru": "Скачать заметки (.md)",
    "es": "Descargar notas (.md)"
  },
  "Данни и офлайн": {
    "en": "Data and offline",
    "ru": "Данные и офлайн",
    "es": "Datos y sin conexión"
  },
  "Изнеси напредъка": {
    "en": "Export progress",
    "ru": "Экспортировать прогресс",
    "es": "Exportar progreso"
  },
  "Внеси от файл": {
    "en": "Import from file",
    "ru": "Импортировать из файла",
    "es": "Importar desde archivo"
  },
  "Свали школата за офлайн": {
    "en": "Download school for offline use",
    "ru": "Скачать школу для офлайн-доступа",
    "es": "Descargar escuela para usar sin conexión"
  },
  "Изтрий всичко": {
    "en": "Delete everything",
    "ru": "Удалить всё",
    "es": "Borrar todo"
  },
  "Удостоверението те чака": {
    "en": "Your certificate awaits",
    "ru": "Ваш сертификат ждёт",
    "es": "Tu certificado te espera"
  },
  "Към курса": {
    "en": "Go to course",
    "ru": "К курсу",
    "es": "Ir al curso"
  },
  "Удостоверение": {
    "en": "Certificate",
    "ru": "Сертификат",
    "es": "Certificado"
  },
  "Име върху удостоверението": {
    "en": "Name on certificate",
    "ru": "Имя в сертификате",
    "es": "Nombre en el certificado"
  },
  "Твоето име": {
    "en": "Your name",
    "ru": "Ваше имя",
    "es": "Tu nombre"
  },
  "Отпечатай или запази като PDF": {
    "en": "Print or save as PDF",
    "ru": "Печать или сохранить в PDF",
    "es": "Imprimir o guardar como PDF"
  },
  "DYRAXIUM · безплатна школа": {
    "en": "DYRAXIUM · free school",
    "ru": "DYRAXIUM · бесплатная школа",
    "es": "DYRAXIUM · escuela gratuita"
  },
  "Удостоверява се, че": {
    "en": "This certifies that",
    "ru": "Настоящим подтверждается, что",
    "es": "Se certifica que"
  },
  "Размер на текста": {
    "en": "Text size",
    "ru": "Размер текста",
    "es": "Tamaño del texto"
  },
  "По-малък текст": {
    "en": "Smaller text",
    "ru": "Уменьшить текст",
    "es": "Reducir texto"
  },
  "По-голям текст": {
    "en": "Larger text",
    "ru": "Увеличить текст",
    "es": "Aumentar texto"
  },
  "Широк текст": {
    "en": "Wide text",
    "ru": "Широкий текст",
    "es": "Texto ancho"
  },
  "Отпечатай": {
    "en": "Print",
    "ru": "Печать",
    "es": "Imprimir"
  },
  "Моите бележки": {
    "en": "My notes",
    "ru": "Мои заметки",
    "es": "Mis notas"
  },
  "Запазено": {
    "en": "Saved",
    "ru": "Сохранено",
    "es": "Guardado"
  },
  "Пазят се само в този браузър": {
    "en": "Stored only in this browser",
    "ru": "Хранится только в этом браузере",
    "es": "Solo se guarda en este navegador"
  },
  "Какво научих, какво да пробвам, въпроси…": {
    "en": "What I learned, what to try, questions…",
    "ru": "Что я узнал, что попробовать, вопросы…",
    "es": "Qué aprendí, qué probar, preguntas…"
  },
  "← Моят напредък": {
    "en": "← My progress",
    "ru": "← Мой прогресс",
    "es": "← Mi progreso"
  },
  "Обхват": {
    "en": "Scope",
    "ru": "Охват",
    "es": "Alcance"
  },
  "Започнатите курсове": {
    "en": "Started courses",
    "ru": "Начатые курсы",
    "es": "Cursos empezados"
  },
  "научени": {
    "en": "learned",
    "ru": "изучено",
    "es": "aprendidas"
  },
  "Още карти": {
    "en": "More cards",
    "ru": "Ещё карточки",
    "es": "Más tarjetas"
  },
  "Няма карти за днес": {
    "en": "No cards due today",
    "ru": "Сегодня нет карточек",
    "es": "No hay tarjetas para hoy"
  },
  "Още няма карти": {
    "en": "No cards yet",
    "ru": "Карточек пока нет",
    "es": "Aún no hay tarjetas"
  },
  "Ела утре за следващите карти.": {
    "en": "Come back tomorrow for the next cards.",
    "ru": "Возвращайтесь завтра за следующими карточками.",
    "es": "Vuelve mañana para las siguientes tarjetas."
  },
  "Завърши урок или избери „Всички курсове“, за да се появят карти.": {
    "en": "Finish a lesson or select “All courses” to see cards.",
    "ru": "Завершите урок или выберите «Все курсы», чтобы появились карточки.",
    "es": "Completa una lección o elige «Todos los cursos» para ver tarjetas."
  },
  "Отговори си наум, после отвори картата.": {
    "en": "Think of the answer, then reveal the card.",
    "ru": "Ответьте мысленно, затем откройте карточку.",
    "es": "Responde mentalmente y luego abre la tarjeta."
  },
  "Покажи отговора": {
    "en": "Show answer",
    "ru": "Показать ответ",
    "es": "Mostrar respuesta"
  },
  "Знаех го": {
    "en": "I knew it",
    "ru": "Я это знал",
    "es": "Lo sabía"
  },
  "Не съвсем": {
    "en": "Not quite",
    "ru": "Не совсем",
    "es": "No del todo"
  },
  "Вярно – напред": {
    "en": "Correct – next",
    "ru": "Верно – дальше",
    "es": "Correcto – siguiente"
  },
  "Ще го видиш пак – напред": {
    "en": "Review again – next",
    "ru": "Повторить позже – дальше",
    "es": "Repasar luego – siguiente"
  },
  "Таймер за фокус": {
    "en": "Focus timer",
    "ru": "Таймер концентрации",
    "es": "Temporizador de concentración"
  },
  "Пауза на таймера": {
    "en": "Pause timer",
    "ru": "Пауза таймера",
    "es": "Pausar temporizador"
  },
  "Пусни таймер за фокус": {
    "en": "Start focus timer",
    "ru": "Запустить таймер",
    "es": "Iniciar temporizador"
  },
  "Нулирай таймера": {
    "en": "Reset timer",
    "ru": "Сбросить таймер",
    "es": "Reiniciar temporizador"
  },
  "Интерфейсът е преведен. Пълните уроци и учебните материали засега са на български.": {
    "en": "The interface is translated. Full lessons and learning materials are currently in Bulgarian.",
    "ru": "Интерфейс переведён. Полные уроки и учебные материалы пока на болгарском.",
    "es": "La interfaz está traducida. Las lecciones completas y los materiales siguen en búlgaro."
  },
  "Пълни писмени уроци": {
    "en": "Complete written lessons",
    "ru": "Полные текстовые уроки",
    "es": "Lecciones completas por escrito"
  },
  "Упражнения, тестове и проекти": {
    "en": "Exercises, quizzes and projects",
    "ru": "Упражнения, тесты и проекты",
    "es": "Ejercicios, pruebas y proyectos"
  },
  "Напредъкът остава при теб": {
    "en": "Your progress stays yours",
    "ru": "Ваш прогресс принадлежит вам",
    "es": "Tu progreso te pertenece"
  },
  "Един файл, работи и офлайн": {
    "en": "One file, works offline",
    "ru": "Один файл, работает офлайн",
    "es": "Un archivo, funciona sin conexión"
  },
  "Визия на живо": {
    "en": "Live visuals",
    "ru": "Живые визуалы",
    "es": "Visuales en vivo"
  },
  "Изкуствен интелект": {
    "en": "Artificial intelligence",
    "ru": "Искусственный интеллект",
    "es": "Inteligencia artificial"
  },
  "Код от нулата": {
    "en": "Coding from scratch",
    "ru": "Код с нуля",
    "es": "Programación desde cero"
  },
  "Системно програмиране": {
    "en": "Systems programming",
    "ru": "Системное программирование",
    "es": "Programación de sistemas"
  },
  "Нужен ли ми е опит?": {
    "en": "Do I need prior experience?",
    "ru": "Нужен ли мне опыт?",
    "es": "¿Necesito experiencia?"
  },
  "Какъв софтуер ми трябва?": {
    "en": "What software do I need?",
    "ru": "Какие программы нужны?",
    "es": "¿Qué software necesito?"
  },
  "Наистина ли всичко е безплатно?": {
    "en": "Is everything really free?",
    "ru": "Всё действительно бесплатно?",
    "es": "¿De verdad es todo gratis?"
  },
  "Къде се пази напредъкът ми?": {
    "en": "Where is my progress stored?",
    "ru": "Где хранится мой прогресс?",
    "es": "¿Dónde se guarda mi progreso?"
  },
  "Има ли видео уроци?": {
    "en": "Are there video lessons?",
    "ru": "Есть ли видеоуроки?",
    "es": "¿Hay lecciones en vídeo?"
  },
  "На какъв език са уроците?": {
    "en": "What language are the lessons in?",
    "ru": "На каком языке уроки?",
    "es": "¿En qué idioma están las lecciones?"
  },
  "Всеки урок е завършен текст с обяснения, стъпки, пример от практиката и чести грешки – не само резюме.": {
    "en": "Every lesson includes complete explanations, steps, practical examples and common mistakes, not just a summary.",
    "ru": "Каждый урок содержит полные объяснения, шаги, практические примеры и типичные ошибки, а не только краткое резюме.",
    "es": "Cada lección incluye explicaciones completas, pasos, ejemplos prácticos y errores habituales, no solo un resumen."
  },
  "Учиш с ръцете си: задача с критерии за самопроверка към всеки урок, тестове по модули и курсови проекти.": {
    "en": "Learn by doing: self-check tasks in every lesson, module quizzes and course projects.",
    "ru": "Учитесь на практике: задания для самопроверки в каждом уроке, тесты по модулям и проекты.",
    "es": "Aprende practicando: tareas de autoevaluación en cada lección, pruebas por módulo y proyectos."
  },
  "Отметки, бележки, дневник на активността и удостоверение за завършен курс. Всичко се пази в браузъра и се пренася с един файл.": {
    "en": "Bookmarks, notes, activity history and completion certificates. Everything stays in your browser and can be transferred with a file.",
    "ru": "Закладки, заметки, история активности и сертификаты. Всё хранится в браузере и переносится одним файлом.",
    "es": "Marcadores, notas, historial de actividad y certificados. Todo se guarda en tu navegador y se puede trasladar con un archivo."
  },
  "Цялата школа е един HTML файл без сървър и регистрация. Можеш да я свалиш и да учиш без интернет.": {
    "en": "The entire school is one HTML file, with no server or account required. Download it and study offline.",
    "ru": "Вся школа работает из одного HTML-файла, без сервера и регистрации. Скачайте его и учитесь офлайн.",
    "es": "Toda la escuela funciona en un archivo HTML, sin servidor ni registro. Descárgalo y estudia sin conexión."
  },
  "От първия микс до сцената: сигнал, софтуер, съдържание и работа в екип.": {
    "en": "From your first mix to the stage: signal, software, content and teamwork.",
    "ru": "От первого микса до сцены: сигнал, программы, контент и командная работа.",
    "es": "De tu primera mezcla al escenario: señal, software, contenido y trabajo en equipo."
  },
  "От първия промпт през агентите и ИИ за визия до това как се обучават моделите.": {
    "en": "From your first prompt to agents, visual AI and model training.",
    "ru": "От первого промпта до агентов, визуального ИИ и обучения моделей.",
    "es": "De tu primer prompt a los agentes, la IA visual y el entrenamiento de modelos."
  },
  "От асемблера и файловите формати до Ghidra, конкурентите ѝ и анализ с ИИ агенти.": {
    "en": "From assembly and file formats to Ghidra, alternative tools and AI-assisted analysis.",
    "ru": "От ассемблера и форматов файлов до Ghidra, альтернативных инструментов и анализа с ИИ.",
    "es": "Del ensamblador y los formatos de archivo a Ghidra, herramientas alternativas y análisis con IA."
  },
  "Python, C, Linux и как кодът става машина – основата под ИИ и reverse engineering.": {
    "en": "Python, C, Linux and how code becomes machine instructions: foundations for AI and reverse engineering.",
    "ru": "Python, C, Linux и путь от кода до машинных инструкций: основы ИИ и реверс-инжиниринга.",
    "es": "Python, C, Linux y cómo el código se convierte en instrucciones: bases para IA e ingeniería inversa."
  },
  "C в дълбочина, модерен C++, Rust и асемблер за x86-64 и ARM64 – кодът най-близо до машината.": {
    "en": "Deep C, modern C++, Rust and assembly for x86-64 and ARM64: code closest to hardware.",
    "ru": "Углублённый C, современный C++, Rust и ассемблер для x86-64 и ARM64: код на уровне железа.",
    "es": "C avanzado, C++ moderno, Rust y ensamblador x86-64 y ARM64: programación próxima al hardware."
  },
  "HTML, CSS, JavaScript, Node.js и игри на Canvas – с кратки видеа със субтитри към част от уроците.": {
    "en": "HTML, CSS, JavaScript, Node.js and Canvas games, with short subtitled videos for some lessons.",
    "ru": "HTML, CSS, JavaScript, Node.js и игры на Canvas с короткими видео и субтитрами к некоторым урокам.",
    "es": "HTML, CSS, JavaScript, Node.js y juegos con Canvas, con vídeos breves subtitulados en algunas lecciones."
  },
  "Не. Всяка пътека започва от нулата, а към всеки курс пише какво трябва да знаеш предварително.": {
    "en": "No. Each path begins from scratch, and every course lists its prerequisites.",
    "ru": "Нет. Каждое направление начинается с нуля, а в курсах указаны требования.",
    "es": "No. Cada itinerario comienza desde cero y cada curso indica los requisitos."
  },
  "Започваш с безплатни и пробни версии. В уроците сочим алтернативи за всеки бюджет, включително с отворен код.": {
    "en": "You can begin with free and trial software. Lessons suggest alternatives for every budget, including open-source options.",
    "ru": "Начать можно с бесплатных и пробных версий. В уроках есть альтернативы на любой бюджет, включая открытый код.",
    "es": "Puedes empezar con programas gratuitos o de prueba. Las lecciones sugieren alternativas para todos los presupuestos, incluido código abierto."
  },
  "Да. Всички курсове и уроци са отворени – без абонамент, без регистрация и без скрити такси.": {
    "en": "Yes. All courses and lessons are open, with no subscriptions, accounts or hidden fees.",
    "ru": "Да. Все курсы и уроки открыты: без подписки, регистрации и скрытых платежей.",
    "es": "Sí. Todos los cursos y lecciones son abiertos, sin suscripciones, registros ni cargos ocultos."
  },
  "Само в твоя браузър. Школата не събира данни и няма профили. За да продължиш на друго устройство, изнеси напредъка от „Моят напредък“ и го внеси там.": {
    "en": "Only in your browser. The school collects no personal data and has no accounts. Export progress from “My progress” and import it on another device.",
    "ru": "Только в браузере. Школа не собирает данные и не создаёт профили. Экспортируйте прогресс из «Мой прогресс» и импортируйте на другом устройстве.",
    "es": "Solo en tu navegador. La escuela no recopila datos ni tiene cuentas. Exporta el progreso desde «Mi progreso» e impórtalo en otro dispositivo."
  },
  "Уроците са писмени. Към някои курсове има връзки към официални видео материали, а в края на всеки урок има бележки за бъдеща видео версия.": {
    "en": "Lessons are written. Some courses link to official videos and include notes about future video versions.",
    "ru": "Уроки текстовые. Некоторые курсы содержат ссылки на официальные видео и заметки о будущих видеоверсиях.",
    "es": "Las lecciones son escritas. Algunos cursos enlazan a vídeos oficiales e incluyen notas sobre futuras versiones en vídeo."
  },
  "Интерфейсът е на български, английски, руски и испански. Пълните уроци са на български.": {
    "en": "The interface is available in Bulgarian, English, Russian and Spanish. Full lessons remain in Bulgarian.",
    "ru": "Интерфейс доступен на болгарском, английском, русском и испанском. Полные уроки пока на болгарском.",
    "es": "La interfaz está disponible en búlgaro, inglés, ruso y español. Las lecciones completas siguen en búlgaro."
  },
  "Пълни уроци, упражнения и проекти – от първия микс до сцената, от първия ред код до собствен агент и от асемблера до Ghidra.": {
    "en": "Full lessons, exercises and projects, from your first mix to the stage, from your first line of code to your own agent, and from assembly to Ghidra.",
    "ru": "Полные уроки, упражнения и проекты: от первого микса до сцены, от первой строки кода до своего агента и от ассемблера до Ghidra.",
    "es": "Lecciones completas, ejercicios y proyectos, de tu primera mezcla al escenario, de tu primera línea de código a tu propio agente y del ensamblador a Ghidra."
  },
  "Всичко в школата е безплатно за учене: всички курсове, уроци, упражнения, тестове и проекти. Няма абонамент, пробен период или заключено съдържание.": {
    "en": "Everything in this school is free to learn: all courses, lessons, exercises, quizzes and projects. No subscription, trial period or locked content.",
    "ru": "Всё обучение бесплатно: курсы, уроки, упражнения, тесты и проекты. Без подписки, пробного периода и закрытого контента.",
    "es": "Todo el contenido es gratuito: cursos, lecciones, ejercicios, pruebas y proyectos. Sin suscripciones, periodos de prueba ni contenido bloqueado."
  },
  "Поверителност: школата не събира лични данни – няма регистрация, аналитика или бисквитки за проследяване. Напредъкът се пази само в твоя браузър. Външните връзки водят към сайтове със собствени правила. Уроците са образователни материали и не са правен съвет.": {
    "en": "Privacy: the school collects no personal data. No registration, analytics or tracking cookies. Progress stays in your browser. External sites have their own policies. Lessons are educational material, not legal advice.",
    "ru": "Конфиденциальность: школа не собирает персональные данные. Нет регистрации, аналитики и отслеживающих cookie. Прогресс хранится в браузере. У сторонних сайтов свои правила. Уроки носят учебный характер и не являются юридической консультацией.",
    "es": "Privacidad: la escuela no recopila datos personales. Sin registro, analítica ni cookies de seguimiento. El progreso permanece en tu navegador. Los sitios externos tienen sus propias políticas. Las lecciones son educativas, no asesoramiento jurídico."
  },
  "Завършени уроци, отметки и бележки. Нищо не се изпраща никъде. Изнеси файл, за да пренесеш напредъка на друго устройство.": {
    "en": "Completed lessons, bookmarks and notes. Nothing is sent anywhere. Export a file to move your progress to another device.",
    "ru": "Завершённые уроки, закладки и заметки. Данные никуда не отправляются. Экспортируйте файл для переноса прогресса.",
    "es": "Lecciones completadas, marcadores y notas. No se envía nada. Exporta un archivo para llevar tu progreso a otro dispositivo."
  },
  "Всяко квадратче е един ден. Колкото по-ярко, толкова повече уроци си завършил.": {
    "en": "Each square is a day. Brighter squares mean more completed lessons.",
    "ru": "Каждый квадрат — один день. Чем ярче, тем больше уроков завершено.",
    "es": "Cada cuadro representa un día. Cuanto más brillante, más lecciones completadas."
  },
  "Удостоверението се създава в браузъра на ученика по отбелязания от него напредък. То не е официален документ за образование и не е проверено от трета страна.": {
    "en": "The certificate is generated in the student's browser using self-reported progress. It is not an official qualification and has not been independently verified.",
    "ru": "Сертификат создаётся в браузере учащегося на основе отмеченного прогресса. Это не официальный документ об образовании, и независимая проверка не проводилась.",
    "es": "El certificado se genera en el navegador según el progreso declarado. No es un título oficial ni ha sido verificado por terceros."
  },
  "Безплатна школа": {
    "en": "Free school",
    "ru": "Бесплатная школа",
    "es": "Escuela gratuita"
  },
  "около": {
    "en": "about",
    "ru": "около",
    "es": "aproximadamente"
  },
  "ч": {
    "en": "h",
    "ru": "ч",
    "es": "h"
  },
  "завършени урока": {
    "en": "lessons completed",
    "ru": "завершённых уроков",
    "es": "lecciones completadas"
  },
  "започнати курса": {
    "en": "courses started",
    "ru": "начатых курсов",
    "es": "cursos empezados"
  },
  "завършени курса": {
    "en": "courses completed",
    "ru": "завершённых курсов",
    "es": "cursos completados"
  },
  "поредни дни": {
    "en": "day streak",
    "ru": "дней подряд",
    "es": "días seguidos"
  },
  "★ Запазен": {
    "en": "★ Saved",
    "ru": "★ Сохранено",
    "es": "★ Guardado"
  },
  "☆ Запази": {
    "en": "☆ Save",
    "ru": "☆ Сохранить",
    "es": "☆ Guardar"
  },
  "Няма отметки. В урока избери „Запази“, за да се върнеш към него по-късно.": {
    "en": "No bookmarks yet. Select “Save” in a lesson to return later.",
    "ru": "Закладок пока нет. Нажмите «Сохранить» в уроке, чтобы вернуться к нему.",
    "es": "Aún no hay marcadores. Selecciona «Guardar» en una lección para volver después."
  },
  "Няма бележки. Пиши ги под всеки урок – пазят се автоматично.": {
    "en": "No notes yet. Add them below any lesson: they save automatically.",
    "ru": "Заметок пока нет. Пишите их под уроками: они сохраняются автоматически.",
    "es": "Aún no hay notas. Escríbelas bajo cualquier lección: se guardan automáticamente."
  },
  "Още нямаш завършени уроци.": {
    "en": "You haven't completed any lessons yet.",
    "ru": "Вы пока не завершили ни одного урока.",
    "es": "Aún no has completado ninguna lección."
  },
  "Отговори наум, после отвори картата.": {
    "en": "Think of an answer, then reveal the card.",
    "ru": "Ответьте мысленно, затем откройте карточку.",
    "es": "Piensa en una respuesta y luego revela la tarjeta."
  },
  "Въпросите от тестовете и картите от завършените уроци се връщат през все по-дълги интервали: на следващия ден, след 3, 7 и 16 дни. Грешният отговор връща картата в началото.": {
    "en": "Quiz questions and cards from completed lessons reappear at increasing intervals: the next day, after 3, 7 and 16 days. A wrong answer resets the card.",
    "ru": "Вопросы и карточки из завершённых уроков повторяются через возрастающие интервалы: на следующий день, через 3, 7 и 16 дней. Неверный ответ возвращает карточку в начало.",
    "es": "Las preguntas y tarjetas de lecciones completadas reaparecen a intervalos crecientes: al día siguiente, después de 3, 7 y 16 días. Una respuesta incorrecta reinicia la tarjeta."
  },
  "Пълният текст на курса остава на български.": {
    "en": "The full course text remains in Bulgarian.",
    "ru": "Полный текст курса остаётся на болгарском.",
    "es": "El texto completo del curso sigue en búlgaro."
  },
  "Готово:": {
    "en": "Done:",
    "ru": "Готово:",
    "es": "Listo:"
  },
  "Да изтрия ли целия напредък, отметките и бележките в този браузър? Това не може да се отмени.": {
    "en": "Delete all progress, bookmarks and notes in this browser? This cannot be undone.",
    "ru": "Удалить весь прогресс, закладки и заметки в этом браузере? Это действие нельзя отменить.",
    "es": "¿Borrar todo el progreso, los marcadores y las notas de este navegador? No se puede deshacer."
  },
  "Данните са изтрити.": {
    "en": "Data deleted.",
    "ru": "Данные удалены.",
    "es": "Datos borrados."
  },
  "Кои са основните идеи на урока": {
    "en": "What are the key ideas of the lesson",
    "ru": "Каковы основные идеи урока",
    "es": "Cuáles son las ideas clave de la lección"
  },
  "Изследвай. Създавай. Надграждай.": {
    "en": "Explore. Create. Evolve.",
    "ru": "Исследуй. Создавай. Развивай.",
    "es": "Explora. Crea. Evoluciona."
  },
  "Не гледай бъдещето.": {
    "en": "Don't just watch the future.",
    "ru": "Не просто наблюдай за будущим.",
    "es": "No te limites a mirar el futuro."
  },
  "Създавай го.": {
    "en": "Build it.",
    "ru": "Создавай его.",
    "es": "Constrúyelo."
  },
  "Шест посоки. Избери откъде да тръгнеш.": {
    "en": "Six paths. Choose where to begin.",
    "ru": "Шесть направлений. Выбери, с чего начать.",
    "es": "Seis caminos. Elige por dónde empezar."
  },
  "Спри анимациите": {
    "en": "Pause animations",
    "ru": "Отключить анимацию",
    "es": "Pausar animaciones"
  },
  "Пусни анимациите": {
    "en": "Enable animations",
    "ru": "Включить анимацию",
    "es": "Activar animaciones"
  },
  "Следващи академични курсове": {
    "en": "Upcoming academic courses",
    "ru": "Будущие академические курсы",
    "es": "Próximos cursos académicos"
  },
  "Тези курсове са планирани. Не са достъпни за обучение, докато не бъдат подготвени и проверени.": {
    "en": "These courses are planned and unavailable until they are written and reviewed.",
    "ru": "Эти курсы запланированы и недоступны до подготовки и проверки.",
    "es": "Estos cursos están planificados y no estarán disponibles hasta su preparación y revisión."
  },
  "Планиран": {
    "en": "Planned",
    "ru": "Запланирован",
    "es": "Planificado"
  },
  "P2 професионални специализации": {
    "en": "P2 professional specializations",
    "ru": "P2 профессиональные специализации",
    "es": "P2 especializaciones profesionales"
  },
  "Разгледай академичната пътна карта": {
    "en": "Explore the academic roadmap",
    "ru": "Посмотреть академический план",
    "es": "Ver la hoja de ruta académica"
  },
  "P1: Академични основи": {
    "en": "P1: Academic foundations",
    "ru": "P1: Академические основы",
    "es": "P1: Fundamentos académicos"
  },
  "Седемте P1 курса имат уроци и проекти. Това са първи редакции на български, които предстои да преминат независима рецензия.": {
    "en": "The seven P1 courses now offer lessons and projects. They are first Bulgarian editions awaiting independent review.",
    "ru": "Семь курсов P1 уже содержат уроки и проекты. Это первые болгарские редакции, ожидающие независимой проверки.",
    "es": "Los siete cursos P1 ya incluyen lecciones y proyectos. Son primeras ediciones en búlgaro pendientes de revisión independiente."
  },
  "Достъпен курс": {
    "en": "Available course",
    "ru": "Доступный курс",
    "es": "Curso disponible"
  },
  "P2: първи специализации": {
    "en": "P2: first specializations",
    "ru": "P2: первые специализации",
    "es": "P2: primeras especializaciones"
  },
  "Трите P2 специализации имат уроци и проекти. Това са първи редакции на български, които предстои да преминат независима рецензия.": {
    "en": "The three P2 specializations now offer lessons and projects. They are first Bulgarian editions awaiting independent review.",
    "ru": "Три специализации P2 уже содержат уроки и проекты. Это первые болгарские редакции, ожидающие независимой проверки.",
    "es": "Las tres especializaciones P2 ya incluyen lecciones y proyectos. Son primeras ediciones en búlgaro pendientes de revisión independiente."
  }
};
function valid(s:unknown): s is Language {return s==="bg"||s==="en"||s==="ru"||s==="es";}
export function readLanguage(): Language {
 try { const s=localStorage.getItem(LANGUAGE_KEY); return valid(s)?s:"bg"; } catch{return "bg";}
}
let current: Language = readLanguage();
export function getLanguage(): Language {return current;}
export function changeLanguage(lang:Language): void {
 current=valid(lang)?lang:"bg";
 try { localStorage.setItem(LANGUAGE_KEY,current); } catch { /* private browsing */ }
 if(typeof document!=="undefined") {document.documentElement.lang=current;document.title="DYRAXIUM | Open Tech Academy";}
}
export function tr(value:string): string {
 const key=value.replace(/\s+/g," ").trim();
 return current==="bg"?value:(dictionary[key]?.[current]??value);
}
export function localeTag(lang:Language): string {return {bg:"bg-BG",en:"en-US",ru:"ru-RU",es:"es-ES"}[lang];}
