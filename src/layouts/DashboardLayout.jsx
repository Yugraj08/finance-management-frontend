import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';

export default function DashboardLayout() {
  return (
    <div className="app-frame">
      <Navbar />
      <main><Outlet /></main>
    </div>
  );
}
