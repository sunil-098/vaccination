
import React from 'react';
import { UserGroupIcon, BeakerIcon, ClipboardListIcon } from './IconComponents';

interface DashboardProps {
  citizensCount: number;
  vaccinesCount: number;
  recordsCount: number;
}

const StatCard: React.FC<{ title: string; value: number; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 flex items-center space-x-6">
        <div className={`p-4 rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-slate-500 uppercase">{title}</p>
            <p className="text-3xl font-bold text-slate-800">{value}</p>
        </div>
    </div>
);


const Dashboard: React.FC<DashboardProps> = ({ citizensCount, vaccinesCount, recordsCount }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800 mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
            title="Total Citizens" 
            value={citizensCount} 
            icon={<UserGroupIcon className="h-8 w-8 text-white"/>}
            color="bg-blue-500"
        />
        <StatCard 
            title="Vaccine Types" 
            value={vaccinesCount} 
            icon={<BeakerIcon className="h-8 w-8 text-white"/>}
            color="bg-green-500"
        />
        <StatCard 
            title="Vaccinations Recorded" 
            value={recordsCount} 
            icon={<ClipboardListIcon className="h-8 w-8 text-white"/>}
            color="bg-purple-500"
        />
      </div>
      <div className="mt-10 bg-white p-8 rounded-xl shadow-lg">
        <h3 className="text-2xl font-bold mb-4">Welcome to the Vaccination Management System</h3>
        <p className="text-slate-600">
          This system provides a simple interface to manage citizens, vaccine inventory, and vaccination records.
          Use the navigation bar above to switch between different sections.
        </p>
        <ul className="list-disc list-inside mt-4 space-y-2 text-slate-600">
            <li><strong>Dashboard:</strong> An overview of the system's data.</li>
            <li><strong>Citizens:</strong> Add new citizens and view the list of all registered individuals.</li>
            <li><strong>Vaccines:</strong> Manage the inventory of different vaccine types.</li>
            <li><strong>Records:</strong> Record new vaccinations and search for existing records by citizen name or ID.</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
