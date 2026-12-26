import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGlobalData } from './store/slices/globalSlice';
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import FifaLoader from './components/FifaLoader';
import Snowfall from './components/Snowfall';
import NewYearPopup from './components/NewYearPopup';

import Home from './pages/Home';
import Services from './pages/Services';
import AllServices from './pages/AllServices';
import ServiceDetails from './pages/ServiceDetails';
import BookService from './pages/BookService';
import Auth from './pages/Auth';
import Dashboard from './pages/admin-module/Dashboard';

import Cockroaches from './pages/service-module/Cockroaches';
import Termites from './pages/service-module/Termites';
import BedBugs from './pages/service-module/BedBugs';
import Rodents from './pages/service-module/Rodents';
import Mosquitoes from './pages/service-module/Mosquitoes';
import Ants from './pages/service-module/Ants';
import WoodBorer from './pages/service-module/WoodBorer';
import BirdControl from './pages/service-module/BirdControl';
import FlyControl from './pages/service-module/FlyControl';
import Commercial from './pages/service-module/Commercial';
import General from './pages/service-module/General';
import HomeService from './pages/service-module/HomeService';
import Lizards from './pages/service-module/Lizards';
import Herbal from './pages/service-module/Herbal';

import BlogList from './pages/BlogList';
import BlogPost from './pages/BlogPost';
import UserDashboard from './pages/user-module/UserDashboard';

import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import OurClients from './pages/OurClients';

import FAQ from './pages/FAQ';

// Placeholder Pages
const Pricing = () => <div className="page container"><h1 className="section-title">Pricing</h1></div>;
const PestGuide = () => <div className="page container"><h1 className="section-title">Pest Identification Guide</h1></div>;
const Payment = () => <div className="page container"><h1 className="section-title">Payment Page</h1></div>;
const Reviews = () => <div className="page container"><h1 className="section-title">Reviews</h1></div>;

const MainLayout = () => {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  const dispatch = useDispatch();
  const { loading } = useSelector(state => state.global);

  React.useEffect(() => {
    dispatch(fetchGlobalData());
  }, [dispatch]);

  if (loading) {
    return <FifaLoader />;
  }

  return (
      <Router>
      <Snowfall />
      <NewYearPopup />
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="colored" />
      <Routes>
        {/* Main Website Routes (Wrapped with Header/Footer) */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/services" element={<Services />} />
          <Route path="/all-services" element={<AllServices />} />
          <Route path="/clients" element={<OurClients />} />
          
          {/* Static Core Service Pages */}
          <Route path="/service/cockroaches" element={<Cockroaches />} />
          <Route path="/service/termites" element={<Termites />} />
          <Route path="/service/bed-bugs" element={<BedBugs />} />
          <Route path="/service/rodents" element={<Rodents />} />
          <Route path="/service/mosquitoes" element={<Mosquitoes />} />
          <Route path="/service/ants" element={<Ants />} />
          <Route path="/service/wood-borer" element={<WoodBorer />} />
          <Route path="/service/bird-control" element={<BirdControl />} />
          <Route path="/service/fly-control" element={<FlyControl />} />
          <Route path="/service/commercial" element={<Commercial />} />
          <Route path="/service/general" element={<General />} />
          <Route path="/service/home-service" element={<HomeService />} />
          <Route path="/service/lizard-control" element={<Lizards />} />
          <Route path="/service/herbal-pest-control" element={<Herbal />} />
          
          <Route path="/service/:name" element={<ServiceDetails />} />
          <Route path="/book" element={<BookService />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/guide" element={<PestGuide />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/bookings" element={<Navigate to="/user-dashboard?tab=bookings" replace />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/profile" element={<Auth />} />
        </Route>

        {/* Standalone Admin Dashboard Route (No Header/Footer) */}
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
