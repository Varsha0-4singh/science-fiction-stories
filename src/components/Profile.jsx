import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock user data
  const userData = {
    name: 'Varsha',
    username: '@varsha_sci_fi',
    level: 12,
    experience: 2450,
    nextLevelExp: 3000,
    joinDate: 'January 2024',
    avatar: 'https://picsum.photos/seed/varsha/150/150.jpg',
    totalStories: 24,
    completedStories: 18,
    inProgressStories: 4,
    newStories: 2,
    achievements: [
      { id: 1, name: 'First Story', description: 'Complete your first story', icon: '📖', unlocked: true },
      { id: 2, name: 'Speed Reader', description: 'Complete 5 stories in a week', icon: '⚡', unlocked: true },
      { id: 3, name: 'Vocabulary Master', description: 'Match 50 word pairs correctly', icon: '🧠', unlocked: true },
      { id: 4, name: 'Explorer', description: 'Try all story genres', icon: '🚀', unlocked: false },
      { id: 5, name: 'Consistent Reader', description: 'Read stories for 30 consecutive days', icon: '📅', unlocked: false },
      { id: 6, name: 'Quiz Champion', description: 'Score 100% on 10 quizzes', icon: '🏆', unlocked: false }
    ],
    recentStories: [
      { id: 1, title: 'The Galactic Time Travelers', author: 'Unknown Author', status: 'completed', progress: 100 },
      { id: 2, title: 'The Lost City of Future Earth', author: 'Unknown Author', status: 'in-progress', progress: 65 },
      { id: 3, title: 'Quantum Paradox', author: 'Unknown Author', status: 'completed', progress: 100 },
      { id: 4, title: 'Neural Networks', author: 'Unknown Author', status: 'new', progress: 10 }
    ]
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed': return 'status-completed';
      case 'in-progress': return 'status-progress';
      case 'new': return 'status-new';
      default: return '';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'in-progress': return 'In Progress';
      case 'new': return 'New';
      default: return '';
    }
  };

  return (
    <div className="page-1-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="brand">BrainyLingo</div>
        
        {/* Mobile Menu Toggle */}
        <button className="mobile-menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? '✕' : '☰'}
        </button>
        
        {/* Navigation Links */}
        <ul className={`nav-links ${isMenuOpen ? 'mobile-open' : ''}`}>
          <li><a href="/" onClick={closeMenu}>Home</a></li>
          <li><a href="/leaderboard" onClick={closeMenu}>Leaderboard</a></li>
          <li><a href="/profile" onClick={closeMenu}>Profile</a></li>
        </ul>
        
        <button className="sign-out-btn">Sign Out</button>
      </nav>

      {/* Main Content */}
      <div className="main-content">
        <h1 style={{color: 'white', textAlign: 'center', fontSize: '2.5rem', marginBottom: '2rem'}}>
          My Profile
        </h1>

        {/* Profile Card */}
        <div className="profile-card">
          <div className="profile-header">
            <img src={userData.avatar} alt={userData.name} className="profile-avatar" />
            <div className="profile-info">
              <h2>{userData.name}</h2>
              <p>{userData.username}</p>
              <div className="level-badge">Level {userData.level}</div>
            </div>
          </div>

          {/* Experience Bar */}
          <div className="exp-container">
            <div className="exp-info">
              <span>Experience: {userData.experience}/{userData.nextLevelExp}</span>
              <span>{Math.round((userData.experience / userData.nextLevelExp) * 100)}%</span>
            </div>
            <div className="exp-bar">
              <div 
                className="exp-progress" 
                style={{ width: `${(userData.experience / userData.nextLevelExp) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Stats */}
          <div className="profile-stats">
            <div className="stat-item">
              <div className="stat-value">{userData.totalStories}</div>
              <div className="stat-label">Total Stories</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{userData.completedStories}</div>
              <div className="stat-label">Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{userData.inProgressStories}</div>
              <div className="stat-label">In Progress</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{userData.newStories}</div>
              <div className="stat-label">New</div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="profile-tabs">
            <button 
              className={`profile-tab ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button 
              className={`profile-tab ${activeTab === 'achievements' ? 'active' : ''}`}
              onClick={() => setActiveTab('achievements')}
            >
              Achievements
            </button>
            <button 
              className={`profile-tab ${activeTab === 'recent' ? 'active' : ''}`}
              onClick={() => setActiveTab('recent')}
            >
              Recent Stories
            </button>
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            {activeTab === 'overview' && (
              <div className="tab-panel">
                <h3>Account Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Username:</span>
                    <span className="info-value">{userData.username}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Member Since:</span>
                    <span className="info-value">{userData.joinDate}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Current Level:</span>
                    <span className="info-value">{userData.level}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Total Experience:</span>
                    <span className="info-value">{userData.experience} XP</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'achievements' && (
              <div className="tab-panel">
                <h3>Achievements</h3>
                <div className="achievements-grid">
                  {userData.achievements.map(achievement => (
                    <div 
                      key={achievement.id} 
                      className={`achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`}
                    >
                      <div className="achievement-icon">{achievement.icon}</div>
                      <div className="achievement-info">
                        <h4>{achievement.name}</h4>
                        <p>{achievement.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'recent' && (
              <div className="tab-panel">
                <h3>Recent Stories</h3>
                <div className="recent-stories">
                  {userData.recentStories.map(story => (
                    <div key={story.id} className="recent-story-card">
                      <div className="story-info">
                        <h4>{story.title}</h4>
                        <p>By {story.author}</p>
                      </div>
                      <div className="story-progress">
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{ width: `${story.progress}%` }}
                          ></div>
                        </div>
                        <span className={`story-status ${getStatusClass(story.status)}`}>
                          {getStatusText(story.status)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;