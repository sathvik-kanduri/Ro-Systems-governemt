import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import './App.css'

function App() {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
  const pathname = window.location.pathname
  const path = (basePath && pathname.startsWith(basePath) ? pathname.slice(basePath.length) : pathname).replace(/\/+$/, '') || '/'
  return path === '/login' ? <LoginPage /> : <HomePage />
}

export default App
