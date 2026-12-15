// Технологии направления. `icon` — название иконки из Lucide (см. components/TechIcon.jsx).
// TODO: уточнить у куратора точный перечень инструментов.
export const technologies = [
  { id: 'java', icon: 'Coffee', group: 'backend', name: 'Java',
    why: { ru: 'Основной язык серверной разработки: банки, телеком, крупные системы.', en: 'A main server-side language: banks, telecom, large systems.' } },
  { id: 'js', icon: 'Braces', group: 'frontend', name: 'JavaScript',
    why: { ru: 'Язык браузера. Делает сайты живыми и интерактивными.', en: 'The language of the browser. Makes sites alive and interactive.' } },
  { id: 'react', icon: 'Atom', group: 'frontend', name: 'React',
    why: { ru: 'Библиотека для интерфейсов из переиспользуемых компонентов.', en: 'A library for building interfaces from reusable components.' } },
  { id: 'htmlcss', icon: 'Layout', group: 'frontend', name: 'HTML & CSS',
    why: { ru: 'Структура и внешний вид любой веб-страницы.', en: 'The structure and look of every web page.' } },
  { id: 'git', icon: 'GitBranch', group: 'tools', name: 'Git & GitHub',
    why: { ru: 'История изменений и командная работа над кодом.', en: 'Change history and teamwork on code.' } },
  { id: 'linux', icon: 'Terminal', group: 'tools', name: 'Linux',
    why: { ru: 'Операционная система серверов и среда разработчика.', en: 'The operating system of servers and a developer’s environment.' } },
  { id: 'net', icon: 'Network', group: 'tools', name: 'TCP/IP & HTTP',
    why: { ru: 'Понимание сети: почему сайт не открывается и как работает API.', en: 'Understanding networks: why a site does not load and how an API works.' } },
  { id: 'sql', icon: 'Database', group: 'backend', name: 'SQL',
    why: { ru: 'Язык баз данных: хранение и выборка данных.', en: 'The language of databases: storing and querying data.' } },
  { id: 'ai', icon: 'Sparkles', group: 'tools', name: 'AI Tools',
    why: { ru: 'ИИ-помощники для кода: ускоряют работу, если уметь их проверять.', en: 'AI coding helpers: they speed you up if you can verify their output.' } },
  { id: 'ide', icon: 'Code2', group: 'tools', name: 'VS Code / IntelliJ',
    why: { ru: 'Редакторы и среды разработки, в которых проходит рабочий день.', en: 'Editors and IDEs where the workday happens.' } },
]

export const techGroups = ['all', 'frontend', 'backend', 'tools']

// Роли, в которых работают выпускники (college.edu.kg)
export const roles = [
  { id: 'frontend', name: 'Front-end', icon: 'Layout',
    text: { ru: 'Строит то, что видит пользователь: интерфейсы сайтов и приложений.', en: 'Builds what the user sees: interfaces of sites and apps.' } },
  { id: 'backend', name: 'Back-end', icon: 'Server',
    text: { ru: 'Делает серверную часть: логику, базы данных, API.', en: 'Builds the server side: logic, databases, APIs.' } },
  { id: 'fullstack', name: 'Full-stack', icon: 'Layers',
    text: { ru: 'Закрывает и клиентскую, и серверную часть продукта.', en: 'Covers both the client and the server side of a product.' } },
  { id: 'devops', name: 'DevOps', icon: 'Cloud',
    text: { ru: 'Автоматизирует сборку, выкладку и работу сервисов.', en: 'Automates building, deploying and running services.' } },
  { id: 'qa', name: 'QA', icon: 'BugOff',
    text: { ru: 'Проверяет качество: ищет ошибки до того, как их найдут пользователи.', en: 'Checks quality: finds bugs before users do.' } },
]
