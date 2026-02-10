import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client'
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import ErrorBoundary from '@/components/ErrorBoundary';
import LoadingPage from '@/components/LoadingPage';
import NotFound from '@/components/NotFound';
import PermissionDenied from '@/components/PermissionDenied'; // 没有权限


const Home = lazy(() => import(`@/pages/${__PROJECT_NAME__}/index.tsx`));


import './global.css'

createRoot(document.getElementById('zycfc-app')!).render(
  // <StrictMode></StrictMode>
  <BrowserRouter basename={`/${__BASE_NAME__}/`}>
    <ErrorBoundary>
      <Suspense fallback={<LoadingPage />}>
        <Routes>
          <Route path={`/${__PROJECT_NAME__}`} element={<Home />} />
          <Route path="/permission-denied" element={<PermissionDenied />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  </BrowserRouter>
)

