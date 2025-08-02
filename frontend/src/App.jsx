import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import SearchPage from './components/SearchPage';
import EpisodesPage from './components/EpisodesPage';
import CoursePage from './components/CoursePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/podcast/:showId" element={<EpisodesPage />} />
        <Route path="/course" element={<CoursePage />} />
      </Routes>
    </Router>
  );
}

export default App;
