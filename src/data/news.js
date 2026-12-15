// Новости и события.
// TODO: заменить на реальные данные — тексты и даты ниже написаны по темам со страницы
// «Студенческая жизнь» college.edu.kg, но не являются реальными объявлениями.
export const newsCategories = ['admission', 'events', 'student-life']

export const news = [
  {
    id: 1,
    category: 'admission',
    date: '2026-05-12',
    title: { ru: 'Открыт приём заявок на Software Engineering', en: 'Applications for Software Engineering are open' },
    excerpt: { ru: 'Заявки принимаются до 15 июля, поступить можно после 9 или 11 класса.', en: 'Applications are accepted until July 15; you can apply after grade 9 or 11.' },
    body: {
      ru: [
        'Колледж открыл приём заявок на направление «Программная инженерия». Подать заявку можно после 9 или 11 класса.',
        'Приём идёт до 15 июля. Если остались вопросы, напиши нам через форму на странице «Контакты» или в WhatsApp.',
      ],
      en: [
        'The college has opened applications for the Software Engineering programme. You can apply after grade 9 or grade 11.',
        'Applications are accepted until July 15. If you have questions, write to us via the form on the Contacts page or on WhatsApp.',
      ],
    },
  },
  {
    id: 2,
    category: 'events',
    date: '2026-04-20',
    title: { ru: 'Хакатон: от идеи до прототипа за выходные', en: 'Hackathon: from idea to prototype in a weekend' },
    excerpt: { ru: 'Команды студентов собирают прототип за два дня вместе с наставниками.', en: 'Student teams build a prototype in two days with mentors.' },
    body: {
      ru: [
        'Хакатоны — одна из любимых форм внеучебной жизни. Команда берёт идею, делит роли и за выходные собирает работающий прототип.',
        'Рядом работают наставники из индустрии: помогают с архитектурой, интерфейсом и презентацией.',
      ],
      en: [
        'Hackathons are one of the favourite parts of student life. A team takes an idea, splits roles and builds a working prototype over a weekend.',
        'Industry mentors are around to help with architecture, interface and the pitch.',
      ],
    },
  },
  {
    id: 3,
    category: 'student-life',
    date: '2026-03-15',
    title: { ru: 'DevClub: сообщество разработчиков колледжа', en: 'DevClub: the college developer community' },
    excerpt: { ru: 'Клуб для всех направлений: код-ревью, мини-доклады и совместные проекты.', en: 'A club open to all programmes: code reviews, short talks and joint projects.' },
    body: {
      ru: [
        'DevClub объединяет тех, кто любит разработку, независимо от направления. Здесь обсуждают инструменты, делают общие проекты и разбирают код друг друга.',
        'Присоединиться можно в любой момент, достаточно прийти на встречу.',
      ],
      en: [
        'DevClub brings together everyone who loves development, whatever their programme. People discuss tools, build joint projects and review each other’s code.',
        'You can join at any time, just come to a meeting.',
      ],
    },
  },
  {
    id: 4,
    category: 'events',
    date: '2026-02-24',
    title: { ru: 'Стажировки у компаний-партнёров', en: 'Internships with partner companies' },
    excerpt: { ru: 'Студенты работают ассистентами и джуниорами у партнёров колледжа.', en: 'Students work as assistants and juniors at partner companies.' },
    body: {
      ru: [
        'Колледж сотрудничает с IT-компаниями и организациями Бишкека. Студенты приходят к партнёрам на практику и работают ассистентами и джуниорами.',
        'Список партнёров можно посмотреть на странице «Карьера».',
      ],
      en: [
        'The college works with IT companies and organisations in Bishkek. Students join partners for practice and work as assistants and juniors.',
        'See the list of partners on the Career page.',
      ],
    },
  },
  {
    id: 5,
    category: 'student-life',
    date: '2026-01-30',
    title: { ru: 'Менторство: наставник из индустрии для каждого', en: 'Mentoring: an industry mentor for everyone' },
    excerpt: { ru: 'Практикующие специалисты помогают студентам с задачами и карьерой.', en: 'Working professionals help students with tasks and careers.' },
    body: {
      ru: [
        'Менторство помогает быстрее разобраться в профессии: наставник отвечает на вопросы, смотрит код и подсказывает, куда расти.',
        'Это часть проектного обучения, где реальные задачи заменяют лекции.',
      ],
      en: [
        'Mentoring helps you understand the profession faster: a mentor answers questions, reviews code and suggests where to grow.',
        'It is part of project-based learning, where real tasks replace lectures.',
      ],
    },
  },
]
