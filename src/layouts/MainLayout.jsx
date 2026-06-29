import { Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FloatingButtons from '../components/layout/FloatingButtons';
import ScrollToTop from '../components/common/ScrollToTop';
import TestDriveModal from '../components/home/TestDriveModal';
import { useTestDrive } from '../context/TestDriveContext';

const MainLayout = () => {
  const { isOpen, presetCar, closeTestDrive } = useTestDrive();

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 pt-[72px]">
        <Outlet />
      </main>
      <Footer />
      <FloatingButtons />
      <TestDriveModal isOpen={isOpen} onClose={closeTestDrive} presetCar={presetCar} />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            borderRadius: '999px',
            background: '#0B0F14',
            color: '#fff',
            fontSize: '14px',
            padding: '12px 20px',
          },
        }}
      />
    </div>
  );
};

export default MainLayout;
