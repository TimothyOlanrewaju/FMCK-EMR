import TopNav from '../components/TopNav';
import Footer from '../components/Footer';
import BottomNav from '../components/BottomNav';
import AppRoute from '../routes/AppRoute';

const AppLayout = ( {baseURL}) => {
  return (
    <div className="app-container">
      <TopNav />
      <BottomNav />
      <AppRoute baseURL={baseURL} />
      <Footer />
    </div>
  );
};

export default AppLayout;