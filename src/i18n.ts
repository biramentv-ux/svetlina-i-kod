/** Interface language packs. Full course Markdown and quizzes remain in Bulgarian until translated. */
export type Language = "bg" | "en" | "ru" | "es";
export const LANGUAGE_KEY = "sk-language";
export const LANGUAGES: ReadonlyArray<{code:Language;label:string}> = [
 {code:"bg",label:"Български"}, {code:"en",label:"English"}, {code:"ru",label:"Русский"}, {code:"es",label:"Español"}
];
const dictionary: Record<string, Partial<Record<Exclude<Language,"bg">,string>>> = {
  "Език": {
    "en": "Language",
    "ru": "Язык",
    "es": "Idioma"
  },
  "Светлина и код": {
    "en": "Light and Code",
    "ru": "Свет и код",
    "es": "Luz y Código"
  },
  "Светлина и код – безплатна школа": {
    "en": "Light and Code – free school",
    "ru": "Свет и код – бесплатная школа",
    "es": "Luz y Código – escuela gratuita"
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
  "Светлина и код – начало": {
    "en": "Light and Code – home",
    "ru": "Свет и код – главная",
    "es": "Luz y Código – inicio"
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
  "Светлина и код · безплатна школа": {
    "en": "Light and Code · free school",
    "ru": "Свет и код · бесплатная школа",
    "es": "Luz y Código · escuela gratuita"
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
 if(typeof document!=="undefined") {document.documentElement.lang=current;document.title=tr("Светлина и код – безплатна школа");}
}
export function tr(value:string): string {
 const key=value.replace(/\\s+/g," ").trim();
 return current==="bg"?value:(dictionary[key]?.[current]??value);
}
export function localeTag(lang:Language): string {return {bg:"bg-BG",en:"en-US",ru:"ru-RU",es:"es-ES"}[lang];}
