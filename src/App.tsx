import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/SideNav'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'


export default function App() {
  return (
    <div className="min-h-screen">
      <Sidebar />
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
        </Routes>
      </main>
    </div>
  )
}