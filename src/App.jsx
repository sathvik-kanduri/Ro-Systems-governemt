import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import './App.css'

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  return path === '/login' ? <LoginPage /> : <HomePage />
}

export default App
