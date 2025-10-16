
import React, { useState } from 'react';
import type { Vaccine } from '../types';
import { PlusIcon } from './IconComponents';

interface VaccineManagementProps {
  vaccines: Vaccine[];
  addVaccine: (vaccine: Omit<Vaccine, 'id'>) => void;
}

const VaccineForm: React.FC<{ addVaccine: (vaccine: Omit<Vaccine, 'id'>) => void }> = ({ addVaccine }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && company && quantity && !isNaN(parseInt(quantity))) {
      addVaccine({ name, company, quantity: parseInt(quantity) });
      setName('');
      setCompany('');
      setQuantity('');
    } else {
      alert('Please fill all fields correctly.');
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
      <h3 className="text-xl font-bold text-slate-800 mb-4">Add New Vaccine</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label htmlFor="vaccineName" className="block text-sm font-medium text-slate-600">Vaccine Name</label>
          <input type="text" id="vaccineName" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="Covishield" />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-slate-600">Company</label>
          <input type="text" id="company" value={company} onChange={e => setCompany(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="Serum Institute" />
        </div>
        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-slate-600">Quantity</label>
          <input type="number" id="quantity" value={quantity} onChange={e => setQuantity(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="1000" />
        </div>
        <button type="submit" className="flex justify-center items-center gap-2 w-full bg-blue-600 text-white py-2 px-4 rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
            <PlusIcon className="h-5 w-5" />
            Add Vaccine
        </button>
      </form>
    </div>
  );
};

const VaccinesList: React.FC<{ vaccines: Vaccine[] }> = ({ vaccines }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6">
            <h3 className="text-xl font-bold text-slate-800">Vaccine Inventory</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">ID</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Company</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Quantity Available</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
            {vaccines.length > 0 ? vaccines.map((vaccine, index) => (
                <tr key={vaccine.id} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{vaccine.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{vaccine.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{vaccine.company}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-800">{vaccine.quantity}</td>
                </tr>
              )) : (
                <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-sm text-slate-500">No vaccines added yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
    </div>
);


const VaccineManagement: React.FC<VaccineManagementProps> = ({ vaccines, addVaccine }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800 mb-6">Vaccine Management</h2>
      <VaccineForm addVaccine={addVaccine} />
      <VaccinesList vaccines={vaccines} />
    </div>
  );
};

export default VaccineManagement;
