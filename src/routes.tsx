import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { RightDetailPage } from './pages/RightDetailPage'
import { SupportDetailPage } from './pages/SupportDetailPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="derecho/:id" element={<RightDetailPage />} />
        <Route path="apoyo/:id" element={<SupportDetailPage />} />
      </Route>
    </Routes>
  )
}
