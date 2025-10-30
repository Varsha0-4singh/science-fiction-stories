import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const StoryDetail = () => {
    const [story, setStory] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('wordExplorer');
    const [draggedWord, setDraggedWord] = useState(null);
    const [matchedPairs, setMatchedPairs] = useState([]);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { id } = useParams();

    useEffect(() => {
        const fetchStory = async () => {
            try {
                const response = await axios.get(`https://mxpertztestapi.onrender.com/api/sciencefiction/${id}`);
                console.log('Story API Response:', response.data);

                let storyData = response.data;
                if (storyData && storyData.data) {
                    storyData = storyData.data;
                }

                setStory(storyData);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching story:', err);
                setError('Failed to fetch story details');
                setLoading(false);
            }
        };

        fetchStory();
    }, [id]);

    const handleDragStart = (word) => {
        setDraggedWord(word);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (imageWord) => {
        if (draggedWord === imageWord) {
            setMatchedPairs([...matchedPairs, draggedWord]);
        }
        setDraggedWord(null);
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const vocabularyWords = [
        { word: 'Galaxy', image: 'galaxy' },
        { word: 'Spaceship', image: 'spaceship' },
        { word: 'Planet', image: 'planet' },
        { word: 'Astronaut', image: 'astronaut' },
        { word: 'Alien', image: 'alien' },
        { word: 'Robot', image: 'robot' }
    ];

    return (
        <div className="page-2-container">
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

            {/* Story Detail Header */}
            <div className="story-detail-header">
                <h1 className="story-detail-title">
                    {story ? (story.title || 'The Lost City of Future Earth') : 'Loading...'}
                </h1>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem' }}>
                    By {story ? (story.author || 'Unknown Author') : 'Loading...'}
                </p>
            </div>

            {/* Interactive Learning Section */}
            <div className="learning-section">
                {loading ? (
                    <div className="loading">Loading story details...</div>
                ) : error ? (
                    <div className="error">⚠️ {error}</div>
                ) : (
                    <>
                        {/* Learning Buttons */}
                        <div className="learning-buttons">
                            <button
                                className={`learning-btn ${activeTab === 'wordExplorer' ? 'active' : ''}`}
                                onClick={() => setActiveTab('wordExplorer')}
                            >
                                Word Explorer
                            </button>
                            <button
                                className={`learning-btn ${activeTab === 'storyAdventure' ? 'active' : ''}`}
                                onClick={() => setActiveTab('storyAdventure')}
                            >
                                Story Adventure
                            </button>
                            <button
                                className={`learning-btn ${activeTab === 'brainQuest' ? 'active' : ''}`}
                                onClick={() => setActiveTab('brainQuest')}
                            >
                                Brain Quest
                            </button>
                        </div>

                        {/* Interactive Content */}
                        <div className="interactive-content">
                            {activeTab === 'wordExplorer' && (
                                <div>
                                    <p className="instruction-text">
                                        Drag Pictures to the matching Words, light up correct pairs, shake for a retry
                                    </p>

                                    <div className="drag-drop-area">
                                        {/* Correction Area */}
                                        <div className="correction-area">
                                            <h3>Words</h3>
                                            <div className="word-cards">
                                                {vocabularyWords.map((item, index) => (
                                                    <div
                                                        key={index}
                                                        className={`word-card ${matchedPairs.includes(item.word) ? 'matched' : ''}`}
                                                        draggable
                                                        onDragStart={() => handleDragStart(item.word)}
                                                        style={{
                                                            background: matchedPairs.includes(item.word)
                                                                ? 'rgba(76, 175, 80, 0.3)'
                                                                : 'rgba(255, 255, 255, 0.1)'
                                                        }}
                                                    >
                                                        {item.word}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Image Cards */}
                                        <div className="correction-area">
                                            <h3>Images</h3>
                                            <div className="image-cards">
                                                {vocabularyWords.map((item, index) => (
                                                    <div
                                                        key={index}
                                                        className={`image-card ${matchedPairs.includes(item.word) ? 'matched' : ''}`}
                                                        onDragOver={handleDragOver}
                                                        onDrop={() => handleDrop(item.word)}
                                                        style={{
                                                            background: matchedPairs.includes(item.word)
                                                                ? 'rgba(76, 175, 80, 0.3)'
                                                                : 'rgba(255, 255, 255, 0.1)'
                                                        }}
                                                    >
                                                        <img
                                                            src={`https://picsum.photos/seed/${item.image}/80/80.jpg`}
                                                            alt={item.word}
                                                        />
                                                        <p>{item.word}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'storyAdventure' && (
                                <div style={{ textAlign: 'center', padding: '2rem' }}>
                                    <h2 style={{ color: 'var(--purple-light)', marginBottom: '2rem' }}>
                                        Story Adventure
                                    </h2>
                                    <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'rgba(255,255,255,0.9)' }}>
                                        {story ? (story.description || 'Embark on an exciting journey through the cosmos!') : 'Loading...'}
                                    </p>
                                    <div style={{ marginTop: '2rem' }}>
                                        <button className="learning-btn">Start Adventure</button>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'brainQuest' && (
                                <div style={{ textAlign: 'center', padding: '2rem' }}>
                                    <h2 style={{ color: 'var(--purple-light)', marginBottom: '2rem' }}>
                                        Brain Quest
                                    </h2>
                                    <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'rgba(255,255,255,0.9)' }}>
                                        Test your knowledge with challenging questions about the story!
                                    </p>
                                    <div style={{ marginTop: '2rem' }}>
                                        <button className="learning-btn">Start Quiz</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>

            <Link to="/" className="back-button" style={{ position: 'fixed', bottom: '2rem', right: '2rem' }}>
                ← Back to Stories
            </Link>
        </div>
    );
};

export default StoryDetail;