// Учебный план направления Software Engineering.
// Срок обучения: 2 года 10 месяцев.
export const duration = { ru: '2 года 10 месяцев', en: '2 years 10 months' }

export const courses = [
  {
    id: 1,
    title: { ru: '1 курс · Фундамент', en: 'Year 1 · Foundation' },
    goal: {
      ru: 'Общая база, английский по уровням и первое знакомство со специальностью.',
      en: 'General base, English by level and a first look at the profession.',
    },
    // TODO: заменить на реальные данные — точный список общеобразовательных предметов
    subjects: [
      {
        id: 'general',
        name: { ru: 'Общеобразовательные предметы', en: 'General education subjects' },
        text: { ru: 'Базовые школьные дисциплины. Список уточняется.', en: 'Core school subjects. The exact list is to be confirmed.' },
      },
      {
        id: 'english',
        name: { ru: 'Английский язык по уровням', en: 'English by levels' },
        text: { ru: 'Группы формируются по уровню: от начального до уверенного.', en: 'Groups are formed by level, from beginner to confident.' },
      },
      {
        id: 'intro',
        name: { ru: 'Введение в специальность', en: 'Introduction to the profession' },
        text: { ru: 'Кто такой программный инженер, как устроена разработка, первые шаги в IT.', en: 'Who a software engineer is, how development works, first steps in IT.' },
      },
    ],
  },
  {
    id: 2,
    title: { ru: '2 курс · Ядро специальности', en: 'Year 2 · Core of the profession' },
    goal: {
      ru: 'Основные профессиональные предметы: именно на них идёт главный упор.',
      en: 'The main professional subjects, where most of the focus goes.',
    },
    subjects: [
      {
        id: 'os',
        name: { ru: 'Operating Systems', en: 'Operating Systems' },
        text: { ru: 'Как работают процессы, память и файловые системы. Linux и командная строка.', en: 'How processes, memory and file systems work. Linux and the command line.' },
      },
      {
        id: 'ai',
        name: { ru: 'AI Tools', en: 'AI Tools' },
        text: { ru: 'Работа с ИИ-ассистентами для кода: как ставить задачи и проверять результат.', en: 'Working with AI coding assistants: how to set tasks and verify the result.' },
      },
      {
        id: 'ielts',
        name: { ru: 'IELTS English', en: 'IELTS English' },
        text: { ru: 'Подготовка к международному экзамену по английскому.', en: 'Preparation for the international English exam.' },
      },
      {
        id: 'net',
        name: { ru: 'Computer Networks', en: 'Computer Networks' },
        text: { ru: 'Модель OSI, TCP/IP, HTTP, DNS: как данные ходят по сети.', en: 'OSI model, TCP/IP, HTTP, DNS: how data travels across the network.' },
      },
      {
        id: 'java',
        name: { ru: 'Java Programming', en: 'Java Programming' },
        text: { ru: 'Объектно-ориентированное программирование и серверная разработка на Java.', en: 'Object-oriented programming and server-side development in Java.' },
      },
      {
        id: 'web',
        name: { ru: 'Web Programming', en: 'Web Programming' },
        text: { ru: 'HTML, CSS, JavaScript и современные фреймворки для сайтов и веб-приложений.', en: 'HTML, CSS, JavaScript and modern frameworks for sites and web apps.' },
      },
    ],
  },
  {
    id: 3,
    title: { ru: '3 курс · Специализация и практика', en: 'Year 3 · Specialisation and practice' },
    goal: {
      ru: 'Специализация, стажировка и дипломный проект.',
      en: 'Specialisation, internship and the diploma project.',
    },
    // TODO: заменить на реальные данные — программа 3 курса пока не получена
    subjects: [
      {
        id: 'y3-placeholder',
        name: { ru: 'Предметы 3 курса', en: 'Year 3 subjects' },
        text: { ru: 'Программа 3 курса уточняется и будет опубликована здесь.', en: 'The Year 3 programme is being finalised and will be published here.' },
        placeholder: true,
      },
    ],
  },
]
