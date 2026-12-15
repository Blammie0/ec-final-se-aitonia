// Проекты студентов.
// TODO: заменить на реальные данные — ниже учебные примеры-заглушки (sample: true).
// Чтобы показать реальный проект: sample: false, добавь image (public/projects/…) и link.
export const projectCategories = ['web', 'backend', 'ai', 'tools']

export const projects = [
  { id: 1, category: 'web', icon: 'Globe', sample: true, tech: ['React', 'CSS'], link: null, image: null,
    title: { ru: 'Сайт кофейни', en: 'Coffee shop website' },
    text: { ru: 'Адаптивный сайт с меню и формой заказа.', en: 'A responsive site with a menu and an order form.' } },
  { id: 2, category: 'backend', icon: 'Server', sample: true, tech: ['Java', 'SQL'], link: null, image: null,
    title: { ru: 'API библиотеки', en: 'Library API' },
    text: { ru: 'Сервис учёта книг и читателей на Java.', en: 'A Java service to track books and readers.' } },
  { id: 3, category: 'ai', icon: 'Sparkles', sample: true, tech: ['AI Tools', 'JavaScript'], link: null, image: null,
    title: { ru: 'Помощник по расписанию', en: 'Schedule assistant' },
    text: { ru: 'Чат-помощник, который отвечает на вопросы о парах.', en: 'A chat assistant that answers questions about classes.' } },
  { id: 4, category: 'tools', icon: 'Terminal', sample: true, tech: ['Linux', 'Bash'], link: null, image: null,
    title: { ru: 'Скрипт резервного копирования', en: 'Backup script' },
    text: { ru: 'Автоматические копии файлов по расписанию.', en: 'Automatic scheduled file backups.' } },
  { id: 5, category: 'web', icon: 'LayoutDashboard', sample: true, tech: ['React', 'Router'], link: null, image: null,
    title: { ru: 'Портал мероприятий', en: 'Events portal' },
    text: { ru: 'Афиша событий с фильтрами по категориям.', en: 'An events listing with category filters.' } },
  { id: 6, category: 'tools', icon: 'Network', sample: true, tech: ['TCP/IP', 'Python'], link: null, image: null,
    title: { ru: 'Сканер локальной сети', en: 'Local network scanner' },
    text: { ru: 'Показывает устройства и открытые порты в сети.', en: 'Shows devices and open ports on a network.' } },
]
