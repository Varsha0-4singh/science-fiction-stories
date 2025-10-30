import React from 'react';
import { Routes, Route } from 'react-router-dom';
import StoriesList from './components/StoriesList';
import StoryDetail from './components/StoryDetail';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';
import Leaderboard from './components/LeaderBoard';
import Profile from './components/Profile';

function App() {
  return (
    <div className="App">
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<StoriesList />} />
          <Route path="/story/:id" element={<StoryDetail />} />
          <Route path="/LeaderBoard" element={<Leaderboard />} />
          <Route path="Profile" element={<Profile />} />
        </Routes>
      </ErrorBoundary>
    </div>
  );
}

export default App;