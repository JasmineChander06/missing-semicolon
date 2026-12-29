import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { IslandPage } from './pages/IslandPage';
import { StudentsPage } from './pages/StudentsPage';
import { QuestsPage } from './pages/QuestsPage';
import { ProfilePage } from './pages/ProfilePage';
import { NotFoundPage } from './pages/NotFoundPage';

// Top-level route definitions inside the shared layout
export function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<IslandPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/quests" element={<QuestsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
