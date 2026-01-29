import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  const { i18n, t } = useTranslation();
  const { user, logout, isAuthenticated } = useAuth();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
              JDU
            </Link>
          </h1>
        </div>

        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/projects">{t('projects')}</Link>
        </nav>

        <div className="auth-section">
          {isAuthenticated ? (
            <div className="user-menu">
              <span className="user-name">{user?.fullName || user?.username}</span>
              <button className="btn-logout" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn-login">Login</Link>
              <Link to="/register" className="btn-register">Register</Link>
            </div>
          )}
        </div>

        <div className="language-selector">
          <button
            className={`lang-btn ${i18n.language === 'ja' ? 'active' : ''}`}
            onClick={() => changeLanguage('ja')}
          >
            日本語
          </button>
          <button
            className={`lang-btn ${i18n.language === 'uz' ? 'active' : ''}`}
            onClick={() => changeLanguage('uz')}
          >
            Ўзбек
          </button>
          <button
            className={`lang-btn ${i18n.language === 'ru' ? 'active' : ''}`}
            onClick={() => changeLanguage('ru')}
          >
            Русский
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
