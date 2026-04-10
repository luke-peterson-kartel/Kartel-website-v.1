import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { SiteLayout } from '@/layouts/SiteLayout'
import { HomePage } from '@/pages/HomePage'
import { PlatformPage } from '@/pages/PlatformPage'
import { HomePageV2 } from '@/pages/HomePageV2'
import { FuturePage } from '@/pages/FuturePage'
import { HomePageV3 } from '@/pages/HomePageV3'
import { ROUTES } from '@/config/routes'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.PLATFORM} element={<PlatformPage />} />
          <Route path="/v2" element={<HomePageV2 />} />
          <Route path="/future" element={<FuturePage />} />
          <Route path="/v3" element={<HomePageV3 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
