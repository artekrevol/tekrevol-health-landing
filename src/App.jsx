import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import InnerPage from './pages/InnerPage'
import { innerPages } from './data/content'

export default function App() {
  return (
    <BrowserRouter
      basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Eight stubbed calculator routes — each renders the generic InnerPage */}
        {Object.keys(innerPages).map((route) => (
          <Route key={route} path={route} element={<InnerPage />} />
        ))}
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}
