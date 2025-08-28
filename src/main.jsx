import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import App from './App.jsx'
import Header from './assets/Components/Header.jsx'
import Footer from './assets/Components/Footer.jsx'
import TopBrokers from './assets/pages/Top-Brokers.jsx';
import BrokerReviews from './assets/pages/BrokerReviews.jsx';
import About from './assets/pages/About.jsx';
import CompareBrokers from './assets/pages/ComapreBrokers'
import StockCalculator from './assets/pages/StockCalculator'
import PortfolioTracker from './assets/pages/PortfolioTracker'
import AiStep from './assets/pages/AiStep.jsx';
import FAQ from './assets/pages/FAQ.jsx';
import Profile from './assets/pages/Profile.jsx';
import AddPost from './assets/pages/AddPost.jsx';
import Tradetype from './assets/pages/Tradetype.jsx';
import Contact from './assets/pages/Contact.jsx';
import Blog from './assets/pages/Blog.jsx';
import StockMarket from './assets/pages/StockMarket.jsx';
import Commodities from './assets/pages/Commodities.jsx';
import Forex from './assets/pages/Forex.jsx';
import Crypto from './assets/pages/Crypto.jsx';
import Derivatives from './assets/pages/Derivatives.jsx';
import Bonds from './assets/pages/Bonds.jsx';
import Digital from './assets/pages/Digital.jsx';
import Collectibles from './assets/pages/Collectibles.jsx';
import Emerging from './assets/pages/Emerging.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/TopBrokers" element={<TopBrokers />} />
        <Route path="/BrokerReviews" element={<BrokerReviews />} />
        <Route path="/About" element={<About />} />
        <Route path="/CompareBrokers" element={<CompareBrokers />} />
        <Route path="/StockCalculator" element={<StockCalculator />} />
        <Route path="/PortfolioTracker" element={<PortfolioTracker />} />
        <Route path="/AiStep" element={<AiStep />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/AddPost" element={<AddPost />} />
        <Route path="/Tradetype" element={<Tradetype />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/FAQ" element={<FAQ />} />
        <Route path="/StockMarket" element={<StockMarket />} />
        <Route path="/Commodities" element={<Commodities />} />
        <Route path="/Forex" element={<Forex />} />
        <Route path="/Crypto" element={<Crypto />} />
        <Route path="/Derivatives" element={<Derivatives />} />
        <Route path="/Bonds" element={<Bonds />} />
        <Route path="/Digital" element={<Digital />} />
        <Route path="/Collectibles" element={<Collectibles />} />
        <Route path="/Emerging" element={<Emerging />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  </StrictMode>
)
