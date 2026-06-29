import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import { PageLoading } from '../components/common/Loading';

const Home = lazy(() => import('../pages/Home'));
const CarList = lazy(() => import('../pages/CarList'));
const CarDetail = lazy(() => import('../pages/CarDetail'));
const PriceList = lazy(() => import('../pages/PriceList'));
const Promotions = lazy(() => import('../pages/Promotions'));
const News = lazy(() => import('../pages/News'));
const NewsDetail = lazy(() => import('../pages/NewsDetail'));
const About = lazy(() => import('../pages/About'));
const Contact = lazy(() => import('../pages/Contact'));
const NotFound = lazy(() => import('../pages/NotFound'));

const withSuspense = (Component) => (
  <Suspense fallback={<PageLoading />}>
    <Component />
  </Suspense>
);

const AppRouter = () => (
  <Routes>
    <Route element={<MainLayout />}>
      <Route path="/" element={withSuspense(Home)} />
      <Route path="/xe-dien" element={withSuspense(CarList)} />
      <Route path="/xe-dien/:slug" element={withSuspense(CarDetail)} />
      <Route path="/bang-gia" element={withSuspense(PriceList)} />
      <Route path="/khuyen-mai" element={withSuspense(Promotions)} />
      <Route path="/tin-tuc" element={withSuspense(News)} />
      <Route path="/tin-tuc/:slug" element={withSuspense(NewsDetail)} />
      <Route path="/gioi-thieu" element={withSuspense(About)} />
      <Route path="/lien-he" element={withSuspense(Contact)} />
      <Route path="/404" element={withSuspense(NotFound)} />
      <Route path="*" element={withSuspense(NotFound)} />
    </Route>
  </Routes>
);

export default AppRouter;
