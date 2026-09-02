import { Route, Routes } from 'react-router-dom'
import { PortafolioPage } from './features/portafolio/components/PortafolioPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/portafolio" element={<PortafolioPage />} />
    </Routes>
  )
}
