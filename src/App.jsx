import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './Pages/login'
import TwoFactor from './Components/Authentication/2fa'
import DashboardPage from './Pages/DashboardPage'
import RetailOutletManagementPage from './Pages/RetailOutletManagementPage'
import RetailOutletDetailsPage from './Pages/RetailOutletDetailsPage'
import RegisterRetailOutletPage from './Pages/RegisterRetailOutletPage'
import TankerDirectoryLandingPage from './Pages/TankerDirectoryLandingPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TankerDirectoryLandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/2fa" element={<TwoFactor />} />
        <Route path="/tankers" element={<TankerDirectoryLandingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/retail-outlets" element={<RetailOutletManagementPage />} />
        <Route path="/retail-outlets/register" element={<RegisterRetailOutletPage />} />
        <Route path="/retail-outlet-details/:id" element={<RetailOutletDetailsPage />} />
      </Routes>
    </Router>
  )
}

export default App
