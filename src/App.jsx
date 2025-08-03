import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Register from './pages/Register';
import Login from './pages/Login';
import VerifyEmail from './pages/VerifyEmail';
import VerifyMfa from './pages/VerifyMfaPage';
import ProfilePage from './components/ProfilePage';
import ProfileDashboard from "./pages/ProfileDashboard";
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import VotingDashboard from './pages/VotingDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
       <Route path="/login" element={<Login />} />
        <Route path="/verify-mfa" element={<VerifyMfa />} />
        <Route path="/verify/:token" element={<VerifyEmail />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/dashboard" element={<ProfileDashboard />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/resetpassword/:token" element={<ResetPassword />} />
<Route path="/dashboard/vote" element={<VotingDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
