import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ja: {
    translation: {
      title: 'JDU開発実績紹介',
      description: 'JDU学生が開発したシステム・サイト情報・デザインモック',
      home: 'ホーム',
      projects: 'プロジェクト',
      project: 'プロジェクト',
      category: 'カテゴリ',
      categories: 'カテゴリ',
      search: '検索',
      language: '言語',
      questions: 'Q&A',
      question: '質問',
      posts: '掲示板',
      post: '投稿',
      viewDetails: '詳細を表示',
      externalLink: '外部リンク',
      developers: '開発者',
      technologies: '技術',
      status: 'ステータス',
      completed: '完了',
      inProgress: '進行中',
      planning: '計画中',
      askQuestion: '質問する',
      addPost: '投稿する',
      reply: '返信',
      noProjects: 'プロジェクトが見つかりません',
      noQuestions: 'Q&Aがありません',
      noPosts: '投稿がありません'
    }
  },
  uz: {
    translation: {
      title: 'JDU Rivojlanish Loyihalarini Namoyish Saytsi',
      description: 'JDU talabalar tomonidan ishlab chiqilgan tizimlar, saytlar va dizayn mockuplari',
      home: 'Bosh sahifa',
      projects: 'Loyihalar',
      project: 'Loyiha',
      category: 'Kategoriya',
      categories: 'Kategoriyalar',
      search: 'Izlash',
      language: 'Til',
      questions: 'Savollar',
      question: 'Savol',
      posts: 'Forumi',
      post: 'Xabar',
      viewDetails: 'Batafsillarni ko\'rish',
      externalLink: 'Tashqi havola',
      developers: 'Ishlab chiquvchilar',
      technologies: 'Texnologiyalar',
      status: 'Holati',
      completed: 'Tugallandi',
      inProgress: 'Jarayon davomida',
      planning: 'Rejalashtirilmoqda',
      askQuestion: 'Savol berish',
      addPost: 'Xabar qo\'shish',
      reply: 'Javob',
      noProjects: 'Loyihalar topilmadi',
      noQuestions: 'Savollar yo\'q',
      noPosts: 'Xabarlar yo\'q'
    }
  },
  ru: {
    translation: {
      title: 'JDU Портал Портфолио Разработок',
      description: 'Системы, сайты и дизайн-макеты, разработанные студентами JDU',
      home: 'Главная',
      projects: 'Проекты',
      project: 'Проект',
      category: 'Категория',
      categories: 'Категории',
      search: 'Поиск',
      language: 'Язык',
      questions: 'Вопросы',
      question: 'Вопрос',
      posts: 'Форум',
      post: 'Пост',
      viewDetails: 'Показать детали',
      externalLink: 'Внешняя ссылка',
      developers: 'Разработчики',
      technologies: 'Технологии',
      status: 'Статус',
      completed: 'Завершено',
      inProgress: 'В процессе',
      planning: 'Планирование',
      askQuestion: 'Задать вопрос',
      addPost: 'Добавить пост',
      reply: 'Ответ',
      noProjects: 'Проекты не найдены',
      noQuestions: 'Вопросов нет',
      noPosts: 'Постов нет'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ja',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
