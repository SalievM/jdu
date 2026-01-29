import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { projectAPI, questionAPI, postAPI } from '../services/api';
import './ProjectDetail.css';

function ProjectDetail() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [posts, setPosts] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjectData();
  }, [id]);

  const loadProjectData = async () => {
    setLoading(true);
    try {
      const projectResponse = await projectAPI.getById(id);
      setProject(projectResponse.data);

      const questionsResponse = await questionAPI.getByProject(id);
      setQuestions(questionsResponse.data);

      const postsResponse = await postAPI.getByProject(id);
      setPosts(postsResponse.data);
    } catch (error) {
      console.error('Error loading project:', error);
      navigate('/projects');
    } finally {
      setLoading(false);
    }
  };

  if (loading || !project) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="project-detail">
      <button className="back-btn" onClick={() => navigate('/projects')}>
        ← {t('projects')}
      </button>

      <div className="detail-header">
        <img
          src={project.imageUrl || 'https://via.placeholder.com/400x300'}
          alt={project.title.ja}
          className="detail-image"
        />
        <div className="detail-info">
          <h1>{project.title.ja}</h1>
          <p className="detail-description">{project.description.ja}</p>
          <div className="detail-meta">
            {project.developers && (
              <div className="meta-item">
                <strong>{t('developers')}:</strong>
                {project.developers.join(', ')}
              </div>
            )}
            {project.technologies && (
              <div className="meta-item">
                <strong>{t('technologies')}:</strong>
                {project.technologies.join(', ')}
              </div>
            )}
            {project.externalLink && (
              <div className="meta-item">
                <a
                  href={project.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="external-link"
                >
                  🔗 {t('externalLink')}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="detail-tabs">
        <button
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          概要
        </button>
        <button
          className={`tab-btn ${activeTab === 'questions' ? 'active' : ''}`}
          onClick={() => setActiveTab('questions')}
        >
          {t('questions')} ({questions.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'posts' ? 'active' : ''}`}
          onClick={() => setActiveTab('posts')}
        >
          {t('posts')} ({posts.length})
        </button>
      </div>

      <div className="detail-content">
        {activeTab === 'overview' && (
          <div className="overview-tab">
            <h2>概要</h2>
            <p>{project.description.ja}</p>
            {project.mockupUrl && (
              <div className="mockup-section">
                <h3>デザインモック</h3>
                <img src={project.mockupUrl} alt="Design Mockup" />
              </div>
            )}
          </div>
        )}

        {activeTab === 'questions' && (
          <div className="questions-tab">
            <h2>{t('questions')}</h2>
            <button className="action-btn">{t('askQuestion')}</button>
            {questions.length === 0 ? (
              <p>{t('noQuestions')}</p>
            ) : (
              <div className="questions-list">
                {questions.map(question => (
                  <div key={question._id} className="question-item">
                    <h4>{question.title}</h4>
                    <p>{question.content}</p>
                    <small>by {question.author.name}</small>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'posts' && (
          <div className="posts-tab">
            <h2>{t('posts')}</h2>
            <button className="action-btn">{t('addPost')}</button>
            {posts.length === 0 ? (
              <p>{t('noPosts')}</p>
            ) : (
              <div className="posts-list">
                {posts.map(post => (
                  <div key={post._id} className="post-item">
                    {post.isPinned && <span className="pinned-badge">📌 Pinned</span>}
                    <h4>{post.title}</h4>
                    <p>{post.content}</p>
                    <small>by {post.author.name}</small>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectDetail;
