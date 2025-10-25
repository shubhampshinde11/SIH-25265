
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Package, List, BarChart2 } from 'lucide-react';
import MotionPage from '../components/MotionPage';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return <MotionPage><p>Loading...</p></MotionPage>;
  }

  const getDashboardContent = () => {
    switch(user.role) {
      case 'Farmer':
      case 'FPO':
      case 'SHG':
        return (
          <>
            <h2 className="text-2xl font-semibold mb-4">Your Listings</h2>
            <div className="bg-white p-4 rounded-lg shadow">
                <p>You have 3 active listings.</p>
                <button className="mt-2 bg-brand-green text-white px-4 py-2 rounded">Add New Listing</button>
            </div>
            <h2 className="text-2xl font-semibold mb-4 mt-8">Recent Orders</h2>
            <div className="bg-white p-4 rounded-lg shadow">
                <p>Order #1234 - 50kg Ragi - Delivered</p>
                <p>Order #1235 - 100kg Bajra - Shipped</p>
            </div>
          </>
        );
      case 'Consumer':
        return (
          <>
            <h2 className="text-2xl font-semibold mb-4">Your Recent Orders</h2>
            <div className="bg-white p-4 rounded-lg shadow">
              <p>Order #5678 - Millet Upma Mix - Delivered</p>
            </div>
          </>
        );
       case 'Startup':
       case 'Processor':
         return (
            <>
                <h2 className="text-2xl font-semibold mb-4">Procurement Requests</h2>
                 <div className="bg-white p-4 rounded-lg shadow">
                    <p>You have 2 active procurement requests.</p>
                    <button className="mt-2 bg-brand-green text-white px-4 py-2 rounded">Post New Request</button>
                </div>
            </>
         )
      default:
        return <p>Welcome to your dashboard!</p>;
    }
  };

  return (
    <MotionPage>
      <h1 className="text-4xl font-bold text-brand-brown mb-2">Welcome, {user.name}!</h1>
      <p className="text-xl text-gray-600 mb-8">{user.role} Dashboard</p>

      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <DashboardCard icon={User} title="Profile" value="View/Edit" color="green" />
        <DashboardCard icon={Package} title="My Orders" value="5" color="yellow" />
        <DashboardCard icon={List} title="My Listings" value="3" color="brown" />
        <DashboardCard icon={BarChart2} title="Analytics" value="View" color="green" />
      </div>

      <div>
        {getDashboardContent()}
      </div>
    </MotionPage>
  );
};

interface CardProps {
    icon: React.ElementType;
    title: string;
    value: string;
    color: 'green' | 'yellow' | 'brown';
}

const DashboardCard: React.FC<CardProps> = ({ icon: Icon, title, value, color }) => {
    const colors = {
        green: 'bg-brand-green',
        yellow: 'bg-brand-yellow',
        brown: 'bg-brand-brown'
    }
    return (
        <div className={`${colors[color]} text-white p-6 rounded-lg shadow-lg flex items-center gap-4`}>
            <Icon size={36} />
            <div>
                <p className="text-sm opacity-80">{title}</p>
                <p className="text-2xl font-bold">{value}</p>
            </div>
        </div>
    )
}

export default DashboardPage;
