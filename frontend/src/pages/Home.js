import React from 'react';
import './Home.css';
import { useTranslation } from 'react-i18next';

function Home() {
  const { t } = useTranslation();

  return (
    <div className="home">
      <header className="hero">
        <div className="hero-content">
          <h1>{t('title')}</h1>
          <p>{t('description')}</p>
        </div>
      </header>

      <section className="intro">
        <div className="intro-box">
          <h2>概要</h2>
          <p>JDU学生が開発したシステム・サイト情報・デザインモックを開発実績サイト上で紹介します。コミュニケーション機能として質問機能と掲示板機能があります。</p>
        </div>

        <div className="features">
          <div className="feature-card">
            <h3>📋 開発実績一覧</h3>
            <p>すべてのプロジェクトを閲覧できます</p>
          </div>
          <div className="feature-card">
            <h3>🔍 カテゴリ検索</h3>
            <p>プロジェクトをカテゴリ別に検索</p>
          </div>
          <div className="feature-card">
            <h3>💬 質問と掲示板</h3>
            <p>プロジェクトごとにコミュニケーション可能</p>
          </div>
          <div className="feature-card">
            <h3>🌐 多言語対応</h3>
            <p>日本語・ウズベク語・ロシア語に対応</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
