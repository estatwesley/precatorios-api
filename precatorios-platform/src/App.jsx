import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

// Importar componentes das páginas
import LandingPage from './components/LandingPage'
import LoginPage from './components/LoginPage'
import Dashboard from './components/Dashboard'
import Marketplace from './components/Marketplace'
import AboutPage from './components/AboutPage'
import ContactPage from './components/ContactPage'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/contato" element={<ContactPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

