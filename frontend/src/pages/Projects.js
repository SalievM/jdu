import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { projectAPI, categoryAPI } from '../services/api';
import './Projects.css';

function Projects() {
  const { t } = useTranslation();
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
    loadProjects();
  }, [selectedCategory, searchTerm, currentPage]);

  const loadCategories = async () => {
    try {
      const response = await categoryAPI.getAll();
      setCategories(response.data);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadProjects = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: 12,
        ...(selectedCategory && { category: selectedCategory }),
        ...(searchTerm && { search: searchTerm })
      };
      const response = await projectAPI.getAll(params);
      setProjects(response.data.projects);
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  return (
    <div className="projects-page">
      <div className="projects-header">
        <h1>{t('projects')}</h1>
      </div>

      <div className="projects-container">
        <aside className="sidebar">
          <div className="filter-section">
            <h3>{t('categories')}</h3>
            <button
              className={`category-btn ${!selectedCategory ? 'active' : ''}`}
              onClick={() => handleCategoryChange('')}
            >
              {t('All')} ({categories.length})
            </button>
            {categories.map(cat => (
              <button
                key={cat._id}
                className={`category-btn ${selectedCategory === cat._id ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat._id)}
              >
                {cat.name.ja}
              </button>
            ))}
          </div>
        </aside>

        <main className="projects-main">
          <div className="search-section">
            <input
              type="text"
              placeholder={t('search')}
              value={searchTerm}
              onChange={handleSearch}
              className="search-input"
            />
          </div>

          {loading ? (
            <div className="loading">Loading...</div>
          ) : projects.length === 0 ? (
            <div className="no-projects">{t('noProjects')}</div>
          ) : (
            <div className="projects-grid">
              {projects.map(project => (
                <Link
                  key={project._id}
                  to={`/project/${project._id}`}
                  className="project-card"
                >
                  <div className="project-image">
                    <img
                      src={project.imageUrl || 'https://via.placeholder.com/300x200'}
                      alt={project.title.ja}
                    />
                  </div>
                  <div className="project-info">
                    <h3>{project.title.ja}</h3>
                    <p className="project-description">
                      {project.description.ja.substring(0, 100)}...
                    </p>
                    <div className="project-meta">
                      <span className={`status ${project.status}`}>
                        {t(project.status)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Projects;
