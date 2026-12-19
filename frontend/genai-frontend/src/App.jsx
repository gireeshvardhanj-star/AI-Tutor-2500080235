import './App.css'

import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useSearchParams
} from 'react-router-dom'

import AdminDashboard from './pages/admin/AdminDashboard.jsx'

import LoginPage from './pages/admin/learner/public/LoginPage.jsx'
import HomePage from './pages/admin/learner/public/HomePage.jsx'
import RegistrationPage from './pages/admin/learner/public/RegistrationPage.jsx'

// Correct LearnerDashboard location
import LearnerDashboard from './pages/admin/learner/LearnerDashboard.jsx'


function DashboardRoute({ role }) {
  const { pathname } = useLocation()

  const path = pathname.replace(/\/+$/, '')
  const page = path.split('/')[2] || 'home'

  return role === 'admin'
    ? <AdminDashboard page={page} />
    : <LearnerDashboard page={page} />
}


function LoginRoute({ admin = false }) {
  const [searchParams] = useSearchParams()

  const initialRole =
    admin || searchParams.get('role') === 'admin'
      ? 'admin'
      : 'learner'

  return (
    <LoginPage
      initialRole={initialRole}
      showRoleSwitch={!admin}
    />
  )
}


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<RegistrationPage />} />

        {/* Login Pages */}
        <Route path="/login" element={<LoginRoute />} />
        <Route path="/admin/login" element={<LoginRoute admin />} />

        {/* Learner Dashboard */}
        <Route
          path="/learner/*"
          element={<DashboardRoute role="learner" />}
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin/*"
          element={<DashboardRoute role="admin" />}
        />

        {/* Default Page */}
        <Route path="*" element={<HomePage />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
