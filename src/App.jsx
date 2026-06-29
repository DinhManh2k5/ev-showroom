import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { TestDriveProvider } from './context/TestDriveContext';
import AppRouter from './router';

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <TestDriveProvider>
          <AppRouter />
        </TestDriveProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
