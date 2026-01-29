const mongoose = require('mongoose');
require('dotenv').config();

const Category = require('./models/Category');
const Project = require('./models/Project');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

// Sample data
const categories = [
  {
    name: {
      ja: 'Webアプリケーション',
      uz: 'Web Dasturi',
      ru: 'Веб-приложение'
    },
    description: {
      ja: 'Webベースのアプリケーション',
      uz: 'Web-asosidagi dasturlar',
      ru: 'Веб-приложения'
    },
    color: '#FF6B6B',
    icon: '🌐'
  },
  {
    name: {
      ja: 'モバイルアプリ',
      uz: 'Mobil Dasturi',
      ru: 'Мобильное приложение'
    },
    description: {
      ja: 'スマートフォン対応アプリケーション',
      uz: 'Smartfon uchun dasturlar',
      ru: 'Мобильные приложения'
    },
    color: '#4ECDC4',
    icon: '📱'
  },
  {
    name: {
      ja: 'デザイン',
      uz: 'Dizayn',
      ru: 'Дизайн'
    },
    description: {
      ja: 'UIUXデザイン',
      uz: 'UIUX Dizayn',
      ru: 'Дизайн UI/UX'
    },
    color: '#FFE66D',
    icon: '🎨'
  },
  {
    name: {
      ja: 'データベース',
      uz: 'Ma\'lumotlar Bazasi',
      ru: 'База данных'
    },
    description: {
      ja: 'データベースシステム',
      uz: 'Ma\'lumotlar bazasi tizimlari',
      ru: 'Системы баз данных'
    },
    color: '#95E1D3',
    icon: '🗄️'
  }
];

const projects = [
  {
    title: {
      ja: 'ポートフォリオサイト',
      uz: 'Portfolio Saytsi',
      ru: 'Сайт портфолио'
    },
    description: {
      ja: 'JDU開発実績を展示するプラットフォーム。複数言語対応で、プロジェクト検索、Q&A、掲示板機能を備えています。',
      uz: 'JDU rivojlanish loyihalarini namoyish etuvchi platforma. Ko\'p tilga mos va loyiha qidirish, Q&A, forum xususiyatlari bilan.',
      ru: 'Платформа для демонстрации проектов разработки JDU. Поддерживает несколько языков с функциями поиска проектов, Q&A и форума.'
    },
    externalLink: 'https://jdu-portfolio.example.com',
    imageUrl: 'https://via.placeholder.com/400x300?text=Portfolio+Site',
    mockupUrl: 'https://via.placeholder.com/800x600?text=Portfolio+Mockup',
    developers: ['Student A', 'Student B'],
    technologies: ['React', 'Express.js', 'MongoDB'],
    status: 'completed'
  },
  {
    title: {
      ja: 'タスク管理アプリ',
      uz: 'Vazifa Boshqarish Dasturi',
      ru: 'Приложение управления задачами'
    },
    description: {
      ja: 'リアルタイム同期のタスク管理Webアプリケーション。チーム協働機能付き。',
      uz: 'Real vaqt sinxronizatsiyasi bilan vazifa boshqarish web dasturi. Guruh hamkorligining xususiyatlari bilan.',
      ru: 'Приложение управления задачами с синхронизацией в реальном времени. С функциями командного сотрудничества.'
    },
    externalLink: 'https://taskapp.example.com',
    imageUrl: 'https://via.placeholder.com/400x300?text=Task+Manager',
    mockupUrl: 'https://via.placeholder.com/800x600?text=Task+Mockup',
    developers: ['Student C', 'Student D'],
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    status: 'completed'
  },
  {
    title: {
      ja: 'Eコマースプラットフォーム',
      uz: 'Elektron Savdo Platformasi',
      ru: 'Платформа электронной коммерции'
    },
    description: {
      ja: 'オンライン販売向けの完全なEコマースプラットフォーム。支払い統合とインベントリ管理機能。',
      uz: 'Onlayn savdo uchun to\'liq elektron savdo platformasi. To\'lov integratsiyasi va inventar boshqarish xususiyatlari.',
      ru: 'Полная платформа электронной коммерции для онлайн-продаж. Интеграция платежей и управление инвентарем.'
    },
    externalLink: 'https://ecommerce.example.com',
    imageUrl: 'https://via.placeholder.com/400x300?text=E-Commerce',
    mockupUrl: 'https://via.placeholder.com/800x600?text=Ecommerce+Mockup',
    developers: ['Student E', 'Student F'],
    technologies: ['React', 'Node.js', 'Stripe', 'MongoDB'],
    status: 'in-progress'
  },
  {
    title: {
      ja: 'AIチャットボット',
      uz: 'AI Chat Bot',
      ru: 'AI Чат-бот'
    },
    description: {
      ja: '自然言語処理を使用したAIチャットボット。複数言語対応。',
      uz: 'Tabiiy til qayta ishlash yordamida AI chat boti. Ko\'p tilga mos.',
      ru: 'AI чат-бот с использованием обработки естественного языка. Поддержка нескольких языков.'
    },
    externalLink: 'https://ai-chatbot.example.com',
    imageUrl: 'https://via.placeholder.com/400x300?text=AI+Chatbot',
    mockupUrl: 'https://via.placeholder.com/800x600?text=Chatbot+Mockup',
    developers: ['Student G'],
    technologies: ['Python', 'TensorFlow', 'React', 'API'],
    status: 'planning'
  }
];

async function seedDatabase() {
  try {
    // Clear existing data
    await Category.deleteMany({});
    await Project.deleteMany({});

    // Insert categories
    const savedCategories = await Category.insertMany(categories);
    console.log('Categories inserted:', savedCategories.length);

    // Insert projects with category references
    const projectsWithCategories = projects.map((project, index) => ({
      ...project,
      category: savedCategories[index % savedCategories.length]._id
    }));

    const savedProjects = await Project.insertMany(projectsWithCategories);
    console.log('Projects inserted:', savedProjects.length);

    console.log('Seed data inserted successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
