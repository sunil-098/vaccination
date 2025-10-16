
import React, { useState } from 'react';
import type { Citizen } from '../types';
import { PlusIcon } from './IconComponents';

interface CitizenManagementProps {
  citizens: Citizen[];
  addCitizen: (citizen: Omit<Citizen, 'id'>) => void;
}

const CitizenForm: React.FC<{ addCitizen: (citizen: Omit<Citizen, 'id'>) => void }> = ({ addCitizen }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && age && city && !isNaN(parseInt(age))) {
      addCitizen({ name, age: parseInt(age), city });
      setName('');
      setAge('');
      setCity('');
    } else {
      alert('Please fill all fields correctly.');
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
      <h3 className="text-xl font-bold text-slate-800 mb-4">Add New Citizen</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-600">Full Name</label>
          <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="John Doe" />
        </div>
        <div>
          <label htmlFor="age" className="block text-sm font-medium text-slate-600">Age</label>
          <input type="number" id="age" value={age} onChange={e => setAge(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="30" />
        </div>
        <div>
          <label htmlFor="city" className="block text-sm font-medium text-slate-600">City</label>
          <input type="text" id="city" value={city} onChange={e => setCity(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="New York" />
        </div>
        <button type="submit" className="flex justify-center items-center gap-2 w-full bg-blue-600 text-white py-2 px-4 rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
          <PlusIcon className="h-5 w-5" />
          Add Citizen
        </button>
      </form>
    </div>
  );
};

const CitizensList: React.FC<{ citizens: Citizen[] }> = ({ citizens }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
    <div className="p-6">
      <h3 className="text-xl font-bold text-slate-800">Registered Citizens</h3>
    </div>
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">ID</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Age</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">City</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-200">
          {citizens.length > 0 ? citizens.map((citizen, index) => (
            <tr key={citizen.id} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{citizen.id}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{citizen.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{citizen.age}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{citizen.city}</td>
            </tr>
          )) : (
            <tr>
              <td colSpan={4} className="px-6 py-4 text-center text-sm text-slate-500">No citizens registered yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);


const CitizenManagement: React.FC<CitizenManagementProps> = ({ citizens, addCitizen }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800 mb-6">Citizen Management</h2>
      <CitizenForm addCitizen={addCitizen} />
      <CitizensList citizens={citizens} />
    </div>
  );
};

export default CitizenManagement;
