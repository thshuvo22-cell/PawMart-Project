import React from 'react';
import { Outlet } from 'react-router-dom';
import Aside from '../compunents/Aside';
import '../pages/Dashboard.css';

const DeshboardLayout = () => (
  <div className="pm-dashboard-layout">
    <Aside />
    <main className="pm-dashboard-main">
      <div className="pm-dashboard-main-inner">
        <Outlet />
      </div>
    </main>
  </div>
);

export default DeshboardLayout;
