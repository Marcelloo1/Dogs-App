import { Link, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage'
import DogsPage from './pages/DogsPage'
import './App.css'

function App() {
  return (
    <>
      <nav>
        <Link to="/">Strona główna</Link> | <Link to="/dogs">Rasy psów</Link>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dogs" element={<DogsPage />} />
        </Routes>
      </main>
    </>
  )
}

export default App
