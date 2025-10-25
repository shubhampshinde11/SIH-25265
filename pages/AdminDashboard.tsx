
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, Package, ShieldCheck, DollarSign } from 'lucide-react';
import MotionPage from '../components/MotionPage';
import { useAuth } from '../context/AuthContext';

const salesData = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 5000 },
  { name: 'Apr', sales: 4500 },
  { name: 'May', sales: 6000 },
  { name: 'Jun', sales: 5500 },
];

const categoryData = [
  { name: 'Raw Grains', value: 400 },
  { name: 'Flours', value: 300 },
  { name: 'Value-Added', value: 300 },
  { name: 'Snacks', value: 200 },
];

const COLORS = ['#4CAF50', '#FFC107', '#795548', '#388E3C'];

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  
  return (
    <MotionPage>
      <h1 className="text-4xl font-bold text-brand-brown mb-2">Admin Dashboard</h1>
      <p className="text-xl text-gray-600 mb-8">Platform Overview & Management</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard icon={Users} title="Total Users" value="1,250" color="green" />
        <StatCard icon={Package} title="Total Products" value="450" color="yellow" />
        <StatCard icon={ShieldCheck} title="Pending Verifications" value="12" color="brown" />
        <StatCard icon={DollarSign} title="Total Revenue" value="₹5,40,000" color="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Monthly Sales</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sales" fill="#4CAF50" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Sales by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </MotionPage>
  );
};

interface StatCardProps {
    icon: React.ElementType;
    title: string;
    value: string;
    color: 'green' | 'yellow' | 'brown';
}

const StatCard: React.FC<StatCardProps> = ({ icon: Icon, title, value, color }) => {
    const colors = {
        green: 'border-brand-green',
        yellow: 'border-brand-yellow',
        brown: 'border-brand-brown'
    }
    const textColors = {
        green: 'text-brand-green',
        yellow: 'text-brand-yellow',
        brown: 'text-brand-brown'
    }
    return (
        <div className={`bg-white p-6 rounded-lg shadow border-l-4 ${colors[color]} flex items-center gap-4`}>
            <Icon size={36} className={textColors[color]} />
            <div>
                <p className="text-sm text-gray-500">{title}</p>
                <p className="text-2xl font-bold text-brand-brown">{value}</p>
            </div>
        </div>
    )
}

export default AdminDashboard;
