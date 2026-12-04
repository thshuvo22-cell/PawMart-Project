import React, { useContext } from 'react';
import { AuthContext } from '../Provider/AuthContext';
import CustomerHome from './CustomerHome';
import AdminHome from './AdminHome';

const DashboardHome = () => {
  const { role, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="pm-dash-chart-loading">Preparing your PawMart dashboard…</div>;
  }

  if (role === 'admin') return <AdminHome />;
  if (role === 'customer') return <CustomerHome />;

  return <div className="pm-dash-list-empty">Your dashboard role could not be determined.</div>;
};

export default DashboardHome;
