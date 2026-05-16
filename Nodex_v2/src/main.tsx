import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './index.css';
import Shell from './components/Shell';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Matching from './pages/Matching';
import Behavioral from './pages/Behavioral';
import Registry from './pages/Registry';
import ProfilePage from './pages/Profile';
import Grants from './pages/Grants';
import Docs from './pages/Docs';
import { getProfile, Profile } from './lib/utils';

function App() {
  const [profile, setProfile] = useState<Profile>(getProfile());
  useEffect(() => {
    const refresh = () => setProfile(getProfile());
    window.addEventListener('storage', refresh);
    window.addEventListener('nodex-profile-updated', refresh as EventListener);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('nodex-profile-updated', refresh as EventListener);
    };
  }, []);
  return <BrowserRouter>
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<Shell />}>
        <Route path="/dashboard" element={<Dashboard profile={profile} />} />
        <Route path="/matching" element={<Matching profile={profile} />} />
        <Route path="/behavioral" element={<Behavioral profile={profile} onProfileChange={setProfile} />} />
        <Route path="/registry" element={<Registry profile={profile} />} />
        <Route path="/profile" element={<ProfilePage profile={profile} onSave={setProfile} />} />
        <Route path="/grants" element={<Grants />} />
        <Route path="/docs" element={<Docs />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  </BrowserRouter>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
