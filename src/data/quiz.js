// Тест «Подходит ли тебе программирование?». В каждом вопросе 3 ответа с баллами 0–2.
export const quiz = [
  { q: { ru: 'Тебе нравится разбираться, как что-то устроено внутри?', en: 'Do you enjoy figuring out how things work inside?' },
    a: [
      { t: { ru: 'Да, часто разбираю и пробую', en: 'Yes, I often take things apart and try' }, p: 2 },
      { t: { ru: 'Иногда, если интересно', en: 'Sometimes, if it is interesting' }, p: 1 },
      { t: { ru: 'Не особо', en: 'Not really' }, p: 0 },
    ] },
  { q: { ru: 'Задача не получается с первого раза. Что делаешь?', en: 'A task fails on the first try. What do you do?' },
    a: [
      { t: { ru: 'Пробую другой подход, пока не выйдет', en: 'Try another approach until it works' }, p: 2 },
      { t: { ru: 'Ищу подсказку или спрашиваю', en: 'Look for a hint or ask' }, p: 1 },
      { t: { ru: 'Бросаю', en: 'Give up' }, p: 0 },
    ] },
  { q: { ru: 'Как ты относишься к математике и логическим задачам?', en: 'How do you feel about maths and logic puzzles?' },
    a: [
      { t: { ru: 'Люблю, это как игра', en: 'I love them, it is like a game' }, p: 2 },
      { t: { ru: 'Нормально, если объяснили', en: 'Fine, if explained well' }, p: 1 },
      { t: { ru: 'Терпеть не могу', en: 'I cannot stand them' }, p: 0 },
    ] },
  { q: { ru: 'Сколько ты готов(а) тратить на одну сложную задачу?', en: 'How long are you ready to spend on one hard task?' },
    a: [
      { t: { ru: 'Несколько часов, если затянуло', en: 'A few hours if I am hooked' }, p: 2 },
      { t: { ru: 'Около часа', en: 'About an hour' }, p: 1 },
      { t: { ru: 'Минут 10–15', en: 'About 10–15 minutes' }, p: 0 },
    ] },
  { q: { ru: 'Тебе интересно создавать свои сайты, игры или приложения?', en: 'Are you interested in making your own sites, games or apps?' },
    a: [
      { t: { ru: 'Да, уже пробовал(а) или очень хочу', en: 'Yes, I already tried or really want to' }, p: 2 },
      { t: { ru: 'Любопытно, но не пробовал(а)', en: 'Curious but never tried' }, p: 1 },
      { t: { ru: 'Нет, мне другое интереснее', en: 'No, other things interest me more' }, p: 0 },
    ] },
  { q: { ru: 'Работа в команде над общим проектом — это…', en: 'Working in a team on a shared project is…' },
    a: [
      { t: { ru: 'Здорово, вместе быстрее', en: 'Great, faster together' }, p: 2 },
      { t: { ru: 'Нормально', en: 'Okay' }, p: 1 },
      { t: { ru: 'Лучше одному', en: 'Better alone' }, p: 0 },
    ] },
  { q: { ru: 'Готов(а) читать документацию и учить английские термины?', en: 'Ready to read documentation and learn English terms?' },
    a: [
      { t: { ru: 'Да, английский пригодится', en: 'Yes, English will come in handy' }, p: 2 },
      { t: { ru: 'Попробую', en: 'I will try' }, p: 1 },
      { t: { ru: 'Не хочется', en: 'I would rather not' }, p: 0 },
    ] },
  { q: { ru: 'Тебя радует, когда что-то «наконец заработало»?', en: 'Does it make you happy when something “finally works”?' },
    a: [
      { t: { ru: 'Очень, ради этого и стараюсь', en: 'A lot, that is why I try' }, p: 2 },
      { t: { ru: 'Приятно', en: 'It is nice' }, p: 1 },
      { t: { ru: 'Мне всё равно', en: 'I do not care' }, p: 0 },
    ] },
]

// Границы результатов (макс. 16 баллов)
export const quizResults = [
  { min: 12, id: 'high',
    title: { ru: 'Тебе точно сюда!', en: 'This is definitely for you!' },
    text: { ru: 'У тебя есть любопытство, упорство и интерес к созданию. Программная инженерия — отличный выбор.', en: 'You have curiosity, persistence and a drive to build. Software engineering is a great choice.' } },
  { min: 7, id: 'mid',
    title: { ru: 'Хорошие шансы', en: 'Good chances' },
    text: { ru: 'Часть качеств уже есть, остальное разовьётся на практике. Приходи и попробуй: первый курс как раз знакомит со специальностью.', en: 'You already have some of the qualities, the rest grows with practice. Come and try: Year 1 introduces the profession.' } },
  { min: 0, id: 'low',
    title: { ru: 'Стоит присмотреться', en: 'Worth a closer look' },
    text: { ru: 'Пока программирование не вызывает азарта. Посмотри проекты студентов и поговори с нами, может быть, интерес появится. Есть и другие направления колледжа.', en: 'Programming does not excite you yet. Look at student projects and talk to us, interest may appear. The college has other programmes too.' } },
]
