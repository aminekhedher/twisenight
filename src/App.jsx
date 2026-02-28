import React, { useState } from 'react';
import PersonalityTest from './components/PersonalityTest';
import MainFeed from './pages/MainFeed';
import MapView from './pages/MapView';
import Profile from './pages/Profile';

function App() {
  const [view, setView] = useState('personality'); // personality, home, map
  const [showRecommendedOnly, setShowRecommendedOnly] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const navigate = (to) => setView(to);

  return (
    <div className="bg-neutral-950 text-white selection:bg-blue-500/30">
      {view === 'personality' && (
        <PersonalityTest onComplete={() => setView('home')} />
      )}
      {view === 'home' && (
        <MainFeed
          onNavigate={navigate}
          showRecommendedOnly={showRecommendedOnly}
          setShowRecommendedOnly={setShowRecommendedOnly}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
        />
      )}
      {view === 'map' && (
        <MapView
          key="map"
          onNavigate={navigate}
          setShowRecommendedOnly={setShowRecommendedOnly}
          setSelectedId={setSelectedId}
        />
      )}
      {view === 'profile' && (
        <Profile
          key="profile"
          onNavigate={navigate}
        />
      )}
    </div>
  );
}

export default App;
