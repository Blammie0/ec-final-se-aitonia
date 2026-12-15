// Проекты студентов. Разделы взяты со страницы «Студенческая жизнь» college.edu.kg:
// Enactus, DevClub, Хакатоны, Стажировки.
// Реальные проекты (sample: false) — только команды Enactus, их назвал заказчик.
// Остальное — заглушки (sample: true).
// TODO: заменить на реальные данные — добавить проекты DevClub, хакатонов и стажировок,
// для каждого можно указать image (файл в public/projects/) и link.
export const projectCategories = ['enactus', 'devclub', 'hackathons', 'internships']

export const projects = [
  // ===== Enactus (реальные проекты) =====
  { id: 1, category: 'enactus', icon: 'Car', sample: false, tech: [], link: null, image: null,
    title: { ru: 'EasyGo', en: 'EasyGo' },
    text: { ru: 'Сервис карпулинга.', en: 'A carpooling service.' } },
  { id: 2, category: 'enactus', icon: 'Leaf', sample: false, tech: [], link: null, image: null,
    title: { ru: 'EcoBrew', en: 'EcoBrew' },
    text: { ru: 'Удобрения из кофейных отходов.', en: 'Fertilizer made from coffee waste.' } },
  { id: 3, category: 'enactus', icon: 'Utensils', sample: false, tech: [], link: null, image: null,
    title: { ru: 'Sakta', en: 'Sakta' },
    text: { ru: 'Вкусная еда без лишних потерь.', en: 'Tasty food without unnecessary waste.' } },
  { id: 4, category: 'enactus', icon: 'BellRing', sample: false, tech: [], link: null, image: null,
    title: { ru: 'KEEPO', en: 'KEEPO' },
    text: { ru: 'Система мгновенного оповещения о выходе ребёнка из безопасной зоны.', en: 'An instant alert system for when a child leaves a safe zone.' } },

  // ===== Заглушки =====
  { id: 5, category: 'devclub', icon: 'Code2', sample: true, tech: [], link: null, image: null,
    title: { ru: 'Проект DevClub', en: 'DevClub project' },
    text: { ru: 'Здесь появится описание реального проекта.', en: 'A real project description will appear here.' } },
  { id: 6, category: 'hackathons', icon: 'Zap', sample: true, tech: [], link: null, image: null,
    title: { ru: 'Проект хакатона', en: 'Hackathon project' },
    text: { ru: 'Здесь появится описание реального проекта.', en: 'A real project description will appear here.' } },
  { id: 7, category: 'internships', icon: 'Briefcase', sample: true, tech: [], link: null, image: null,
    title: { ru: 'Стажировка у партнёра', en: 'Partner internship' },
    text: { ru: 'Здесь появится описание реального проекта.', en: 'A real project description will appear here.' } },
]
