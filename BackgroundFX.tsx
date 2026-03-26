import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './theme/ThemeContext';
import { ToastProvider } from './components/Toast';
import { BackgroundFXProvider } from './components/BackgroundFX';
import StatusBar from './components/StatusBar';
import TabNavigation from './components/TabNavigation';
import Intro from './pages/Intro';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CarouselDashboard from './pages/CarouselDashboard';
import Team from './pages/Team';
import Planner from './pages/Planner';
import FlightPlan from './pages/FlightPlan';
import Aircraft from './pages/Aircraft';
import Missions from './pages/Missions';
import Gallery from './pages/Gallery';
import Manual from './pages/Manual';
import WizardForm from './pages/WizardForm';
import './theme/tokens.css';
import './App.css';

function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  return (
    <div className="app-layout">
      <StatusBar />
      <TabNavigation />
      <main className="app-main">
        <div className="app-main__content" key={location.pathname}>
          {children}
        </div>
      </main>
    </div>
  );
}

function AppRoutes() {
  return (
    <BackgroundFXProvider>
      <Routes>
        {/* Intro splash screen */}
        <Route path="/" element={<Intro />} />
        
        {/* Public routes without layout */}
        <Route path="/landing" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        
        {/* Dashboard routes with layout */}
        <Route path="/dashboard" element={
          <AppLayout><Dashboard /></AppLayout>
        } />
        <Route path="/ops" element={
          <AppLayout><CarouselDashboard /></AppLayout>
        } />
        <Route path="/team" element={
          <AppLayout><Team /></AppLayout>
        } />
        <Route path="/planner" element={
          <AppLayout><Planner /></AppLayout>
        } />
        <Route path="/flight-plan" element={
          <AppLayout><FlightPlan /></AppLayout>
        } />
        <Route path="/aircraft" element={
          <AppLayout><Aircraft /></AppLayout>
        } />
        <Route path="/missions" element={
          <AppLayout><Missions /></AppLayout>
        } />
        <Route path="/gallery" element={
          <AppLayout><Gallery /></AppLayout>
        } />
        <Route path="/manual" element={
          <AppLayout><Manual /></AppLayout>
        } />
        <Route path="/setup" element={
          <AppLayout><WizardForm /></AppLayout>
        } />
        
        {/* Fallback */}
        <Route path="*" element={<Intro />} />
      </Routes>
    </BackgroundFXProvider>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Router>
          <AppRoutes />
        </Router>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
