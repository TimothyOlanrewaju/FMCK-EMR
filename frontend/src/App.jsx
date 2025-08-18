import { BrowserRouter } from 'react-router-dom';
import LoadingOverlay from './components/LoadingOverlay';
import AppLayout from './layouts/AppLayout';
import Sidebar from './components/Sidebar';

function App() {
  const baseURL = 'http://127.0.0.1:8000';
  return (
    <BrowserRouter>
      <LoadingOverlay />
      <div className="page-wrapper">
        <div className="main-container">
          <Sidebar />
          <AppLayout baseURL={baseURL} />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;