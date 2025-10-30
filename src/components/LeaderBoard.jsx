import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Leaderboard = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('weekly');

  // Mock leaderboard data
  const weeklyData = [
    { id: 1, name: 'Alex Chen', score: 2450, stories: 12, avatar: 'https://picsum.photos/seed/alex/50/50.jpg' },
    { id: 2, name: 'Sarah Johnson', score: 2380, stories: 11, avatar: 'https://picsum.photos/seed/sarah/50/50.jpg' },
    { id: 3, name: 'Mike Rodriguez', score: 2290, stories: 10, avatar: 'https://picsum.photos/seed/mike/50/50.jpg' },
    { id: 4, name: 'Emily Watson', score: 2150, stories: 9, avatar: 'https://picsum.photos/seed/emily/50/50.jpg' },
    { id: 5, name: 'David Kim', score: 2080, stories: 8, avatar: 'https://picsum.photos/seed/david/50/50.jpg' },
    { id: 6, name: 'Lisa Anderson', score: 1950, stories: 8, avatar: 'https://picsum.photos/seed/lisa/50/50.jpg' },
    { id: 7, name: 'James Wilson', score: 1820, stories: 7, avatar: 'https://picsum.photos/seed/james/50/50.jpg' },
    { id: 8, name: 'Maria Garcia', score: 1750, stories: 7, avatar: 'https://picsum.photos/seed/maria/50/50.jpg' }
  ];

  const allTimeData = [
    { id: 1, name: 'Sarah Johnson', score: 12480, stories: 62, avatar: 'https://picsum.photos/seed/sarah/50/50.jpg' },
    { id: 2, name: 'Alex Chen', score: 11950, stories: 58, avatar: 'https://picsum.photos/seed/alex/50/50.jpg' },
    { id: 3, name: 'Mike Rodriguez', score: 11230, stories: 55, avatar: 'https://picsum.photos/seed/mike/50/50.jpg' },
    { id: 4, name: 'Emily Watson', score: 10560, stories: 52, avatar: 'https://picsum.photos/seed/emily/50/50.jpg' },
    { id: 5, name: 'David Kim', score: 9890, stories: 48, avatar: 'https://picsum.photos/seed/david/50/50.jpg' },
    { id: 6, name: 'Lisa Anderson', score: 9250, stories: 45, avatar: 'https://picsum.photos/seed/lisa/50/50.jpg' },
    { id: 7, name: 'James Wilson', score: 8720, stories: 42, avatar: 'https://picsum.photos/seed/james/50/50.jpg' },
    { id: 8, name: 'Maria Garcia', score: 8150, stories: 40, avatar: 'https://picsum.photos/seed/maria/50/50.jpg' }
  ];

  const currentData = activeTab === 'weekly' ? weeklyData : allTimeData;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return rank;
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
          Leaderboard
        </h1>

        {/* Tab Selection */}
        <div className="function-buttons">
          <button 
            className={`function-btn ${activeTab === 'weekly' ? 'active' : ''}`}
            onClick={() => setActiveTab('weekly')}
          >
            This Week
          </button>
          <button 
            className={`function-btn ${activeTab === 'allTime' ? 'active' : ''}`}
            onClick={() => setActiveTab('allTime')}
          >
            All Time
          </button>
        </div>

        {/* Leaderboard Table */}
        <div className="leaderboard-container">
          <div className="leaderboard-table">
            <div className="table-header">
              <div>Rank</div>
              <div>Player</div>
              <div>Score</div>
              <div>Stories</div>
            </div>
            
            {currentData.map((player) => (
              <div key={player.id} className="table-row">
                <div className="rank-cell">
                  <span className="rank-icon">{getRankIcon(player.id)}</span>
                </div>
                <div className="player-cell">
                  <img src={player.avatar} alt={player.name} className="player-avatar" />
                  <span>{player.name}</span>
                </div>
                <div className="score-cell">{player.score.toLocaleString()}</div>
                <div className="stories-cell">{player.stories}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Your Position */}
        <div className="your-position">
          <h3>Your Position</h3>
          <div className="table-row highlighted">
            <div className="rank-cell">
              <span className="rank-icon">12</span>
            </div>
            <div className="player-cell">
              <img src="https://picsum.photos/seed/you/50/50.jpg" alt="You" className="player-avatar" />
              <span>You</span>
            </div>
            <div className="score-cell">1,450</div>
            <div className="stories-cell">6</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;