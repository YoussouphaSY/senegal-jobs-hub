import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import JobsPage from './pages/JobsPage';
import JobDetailPage from './pages/JobDetailPage';
import AboutPage from './pages/AboutPage';
import CompanyPage from './pages/CompanyPage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';
import AIAssistant from './components/AIAssistant';
import { Toaster } from 'sonner';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Toaster richColors position="top-center" />
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/emplois" element={<JobsPage />} />
          <Route path="/emplois/:id" element={<JobDetailPage />} />
          <Route path="/a-propos" element={<AboutPage />} />
          <Route path="/entreprises" element={<CompanyPage />} />
          <Route path="/connexion" element={<AuthPage />} />
          <Route path="/profil" element={<ProfilePage />} />
        </Routes>
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
}
