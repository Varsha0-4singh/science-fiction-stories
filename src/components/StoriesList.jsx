import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const StoriesList = () => {
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeFilter, setActiveFilter] = useState('all');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const fetchStories = async () => {
            try {
                const response = await axios.get('https://mxpertztestapi.onrender.com/api/sciencefiction');
                console.log('API Response:', response.data);

                let storiesData = response.data;
                if (!Array.isArray(storiesData)) {
                    if (storiesData && storiesData.data && Array.isArray(storiesData.data)) {
                        storiesData = storiesData.data;
                    } else {
                        storiesData = [];
                    }
                }

                // Add mock status to stories
                const storiesWithStatus = storiesData.map((story, index) => ({
                    ...story,
                    status: index % 3 === 0 ? 'new' : index % 3 === 1 ? 'progress' : 'completed'
                }));

                setStories(storiesWithStatus);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching stories:', err);
                setError('Failed to fetch stories');
                setLoading(false);
            }
        };

        fetchStories();
    }, []);

    const filteredStories = Array.isArray(stories) ? stories.filter(story => {
        if (activeFilter === 'all') return true;
        return story.status === activeFilter;
    }) : [];

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <div className="page-1-container">
            {/* Navigation Bar - Always Visible */}
            <nav className="navbar">
                <div className="brand">BrainyLingo</div>

                {/* Mobile Menu Toggle */}
                <button className="mobile-menu-toggle" onClick={toggleMenu}>
                    {isMenuOpen ? '✕' : '☰'}
                </button>

                {/* Navigation Links */}
                <ul className={`nav-links ${isMenuOpen ? 'mobile-open' : ''}`}>
                    <li><Link to="/" onClick={closeMenu}>Home</Link></li>
                    <li><Link to="/leaderboard" onClick={closeMenu}>Leaderboard</Link></li>
                    <li><Link to="/profile" onClick={closeMenu}>Profile</Link></li>
                </ul>

                <button className="sign-out-btn">Sign Out</button>
            </nav>

            {/* Main Content */}
            <div className="main-content">
                {loading ? (
                    <div className="loading">Loading stories...</div>
                ) : error ? (
                    <div className="error">⚠️ {error}</div>
                ) : (
                    <>
                        <h1 style={{ color: 'white', textAlign: 'center', fontSize: '2.5rem', marginBottom: '2rem' }}>
                            Science Fiction Stories
                        </h1>

                        {/* Function Buttons */}
                        <div className="function-buttons">
                            <button
                                className={`function-btn ${activeFilter === 'all' ? 'active' : ''}`}
                                onClick={() => setActiveFilter('all')}
                            >
                                All Stories
                            </button>
                            <button
                                className={`function-btn ${activeFilter === 'new' ? 'active' : ''}`}
                                onClick={() => setActiveFilter('new')}
                            >
                                New
                            </button>
                            <button
                                className={`function-btn ${activeFilter === 'progress' ? 'active' : ''}`}
                                onClick={() => setActiveFilter('progress')}
                            >
                                In Progress
                            </button>
                            <button
                                className={`function-btn ${activeFilter === 'completed' ? 'active' : ''}`}
                                onClick={() => setActiveFilter('completed')}
                            >
                                Completed
                            </button>
                            <button className="function-btn" onClick={() => setActiveFilter('all')}>
                                Clear All
                            </button>
                        </div>

                        {/* Stories Grid */}
                        <div className="stories-grid">
                            {filteredStories.map((story, index) => (
                                <div key={story.id || index} className="story-card">
                                    <img
                                        src={`https://ik.imagekit.io/dev24/${story.Image}`}
                                        alt={story.title}
                                        className="story-card-image"
                                        onError={(e) => {
                                            e.target.src = `https://picsum.photos/seed/scifi${index}/300/200.jpg`;
                                        }}
                                    />
                                    <div className="story-card-content">
                                        <h3 className="story-card-title">{story.title || 'The Galactic Time Travelers'}</h3>
                                        <p className="story-card-author">By {story.author || 'Unknown Author'}</p>
                                        <span className={`story-status status-${story.status}`}>
                                            {story.status === 'new' ? 'New' : story.status === 'progress' ? 'In Progress' : 'Completed'}
                                        </span>
                                        <Link to={`/story/${story.id || index}`} className="read-more-btn">
                                            Read More
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {filteredStories.length === 0 && (
                            <div style={{ textAlign: 'center', color: 'white', marginTop: '3rem' }}>
                                <p>No stories found for this filter.</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default StoriesList;