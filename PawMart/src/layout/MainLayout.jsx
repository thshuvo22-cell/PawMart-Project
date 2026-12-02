
import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../compunents/Navbar';
import Footer from '../compunents/Footer';
import PawCareAI from '../compunents/PawCareAI';

const MainLayout = () => {
  return (
    <div className="main-layout">
      <Navbar />
      <Outlet />
      <Footer />

      {/* PawCare AI Chatbot */}
      <PawCareAI />
    </div>
  );
};

export default MainLayout;
