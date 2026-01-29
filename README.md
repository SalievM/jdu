# JDU 開発実績紹介サイト (JDU Development Portfolio Showcase)

## 概要 / Overview

JDU学生が開発したシステム・サイト情報・デザインモックを開発実績サイト上で紹介するプラットフォームです。
コミュニケーション機能として質問機能と掲示板機能があります。

A comprehensive portfolio showcase platform for JDU student projects with integrated communication features including Q&A and bulletin board functionality.

**Languages Supported:**
- 日本語 (Japanese)
- Ўзбек (Uzbek)
- Русский (Russian)

## 必要機能 / Required Features

✅ **1. 開発実績一覧表示**
- All projects displayed with filtering and search capabilities
- Category-based browsing
- Project status indicators (Completed, In Progress, Planning)

✅ **2. 開発実績の登録と詳細表示**
- Project registration endpoint
- Detailed project view with description, mockups, and metadata
- External links support

✅ **3. 開発実績の外部リンク**
- Each project can have an external link
- Support for design mockup images

✅ **4. 開発実績単位で質問と掲示板**
- Q&A system per project
- Bulletin board with comments
- Pin feature for important posts

✅ **5. カテゴリ別検索**
- Category filtering
- Full-text search functionality
- Pagination support

✅ **6. 多言語対応**
- Japanese, Uzbek, and Russian support
- Language switcher in header
- Dynamic translation using i18next

## プロジェクト構成 / Project Structure

```
.
├── frontend/                 # React Frontend
│   ├── public/              # Static files
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── App.js          # Main app
│   │   ├── i18n.js         # i18n configuration
│   │   └── index.js        # Entry point
│   ├── package.json
│   └── .env.example
│
├── backend/                 # Express.js Backend
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── server.js           # Main server
│   ├── package.json
│   └── .env.example
│
└── README.md               # This file

```

## インストール / Installation

### 前提条件 / Prerequisites

- Node.js 14+
- MongoDB 4.4+
- npm or yarn

### バックエンド設定 / Backend Setup

```bash
cd backend

# Copy environment file
cp .env.example .env

# Update .env with your MongoDB connection string
# MONGODB_URI=mongodb://localhost:27017/jdu-portfolio

# Install dependencies
npm install

# Start server
npm run dev
```

The backend API will run on `http://localhost:5000`

### フロントエンド設定 / Frontend Setup

```bash
cd frontend

# Copy environment file
cp .env.example .env

# Install dependencies
npm install

# Start development server
npm start
```

The frontend will run on `http://localhost:3000`

## API エンドポイント / API Endpoints

### Projects
- `GET /api/projects` - Get all projects (with pagination, filtering, search)
- `GET /api/projects/:id` - Get project details
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Questions
- `GET /api/questions/project/:projectId` - Get all Q&A for project
- `GET /api/questions/:id` - Get question details
- `POST /api/questions` - Create question
- `POST /api/questions/:id/reply` - Add reply to question
- `PUT /api/questions/:id/status` - Update question status
- `DELETE /api/questions/:id` - Delete question

### Posts (Bulletin Board)
- `GET /api/posts/project/:projectId` - Get all posts for project
- `GET /api/posts/:id` - Get post details
- `POST /api/posts` - Create post
- `POST /api/posts/:id/comment` - Add comment to post
- `PUT /api/posts/:id/pin` - Toggle pin status
- `DELETE /api/posts/:id` - Delete post

## データモデル / Data Models

### Project
```javascript
{
  title: { ja, uz, ru },
  description: { ja, uz, ru },
  category: ObjectId,
  externalLink: String,
  imageUrl: String,
  mockupUrl: String,
  developers: [String],
  technologies: [String],
  status: String, // 'completed', 'in-progress', 'planning'
  createdAt: Date,
  updatedAt: Date
}
```

### Category
```javascript
{
  name: { ja, uz, ru },
  description: { ja, uz, ru },
  color: String,
  icon: String,
  createdAt: Date
}
```

### Question
```javascript
{
  projectId: ObjectId,
  title: String,
  content: String,
  author: { name, email },
  replies: [{ content, author, createdAt }],
  status: String, // 'open', 'closed', 'resolved'
  createdAt: Date,
  updatedAt: Date
}
```

### Post
```javascript
{
  projectId: ObjectId,
  title: String,
  content: String,
  author: { name, email },
  comments: [{ content, author, createdAt }],
  isPinned: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 機能詳細 / Feature Details

### 🎯 ホームページ
- JDU開発実績紹介の概要
- 主要機能の紹介
- プロジェクト一覧へのナビゲーション

### 📚 プロジェクト一覧
- グリッド表示
- カテゴリフィルタリング
- キーワード検索
- ステータスバッジ
- ページネーション

### 🔍 プロジェクト詳細
- プロジェクト画像とメタデータ
- 詳細説明
- 開発者情報
- 使用技術
- 外部リンク
- デザインモック表示

### 💬 Q&A機能
- プロジェクトごとのQ&Aセクション
- 質問投稿
- 返信機能
- ステータス管理（Open/Closed/Resolved）

### 📋 掲示板機能
- プロジェクトごとの掲示板
- 投稿作成
- コメント機能
- 重要投稿のピン留め
- 投稿の並び替え

### 🌐 多言語サポート
- 日本語 / Ўзбек / Русский
- ヘッダーの言語切り替え
- すべてのコンテンツが複数言語対応

## デプロイ / Deployment

### フロントエンド (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the build folder
```

### バックエンド (Heroku/Railway)
```bash
cd backend
# Set environment variables
heroku config:set MONGODB_URI=<your-mongodb-uri>
heroku config:set JWT_SECRET=<your-jwt-secret>
git push heroku main
```

## 環境変数 / Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/jdu-portfolio
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## セキュリティ注意事項 / Security Notes

- 本番環境では必ず環境変数を設定してください
- MongoDBの接続を保護してください
- CORS設定を適切に構成してください
- API認証を実装することをお勧めします
- 入力値のバリデーションを実装してください

## ライセンス / License

MIT License

## サポート / Support

質問やバグ報告は、プロジェクトのイシューページにお願いします。

---

**Project Theme:** JDU Development Portfolio Showcase Site  
**Created:** January 2026  
**Version:** 1.0.0
