import React, { useState, useMemo } from 'react';
import type { VaccinationRecord, Citizen, Vaccine } from '../types';
import { PlusIcon, SearchIcon } from './IconComponents';

interface VaccinationRecordsProps {
  records: VaccinationRecord[];
  citizens: Citizen[];
  vaccines: Vaccine[];
  addRecord: (record: Omit<VaccinationRecord, 'id'>) => Promise<boolean>;
  citizenMap: Map<string, string>;
  vaccineMap: Map<string, string>;
}

const VaccinationForm: React.FC<{ citizens: Citizen[], vaccines: Vaccine[], addRecord: (record: Omit<VaccinationRecord, 'id'>) => Promise<boolean> }> = ({ citizens, vaccines, addRecord }) => {
  const [citizenId, setCitizenId] = useState('');
  const [vaccineId, setVaccineId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [doseNumber, setDoseNumber] = useState<VaccinationRecord['doseNumber']>(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (citizenId && vaccineId && date) {
      const success = await addRecord({ citizenId, vaccineId, date, doseNumber });
      if (success) {
        setCitizenId('');
        setVaccineId('');
        setDoseNumber(1);
        setDate(new Date().toISOString().split('T')[0]);
      }
    } else {
      alert('Please select a citizen, vaccine, and date.');
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
      <h3 className="text-xl font-bold text-slate-800 mb-4">Record New Vaccination</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
        <div>
          <label htmlFor="citizen" className="block text-sm font-medium text-slate-600">Citizen</label>
          <select id="citizen" value={citizenId} onChange={e => setCitizenId(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
            <option value="">Select Citizen</option>
            {citizens.map(c => <option key={c.id} value={c.id}>{c.name} ({c.id})</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="vaccine" className="block text-sm font-medium text-slate-600">Vaccine</label>
          <select id="vaccine" value={vaccineId} onChange={e => setVaccineId(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
            <option value="">Select Vaccine</option>
            {vaccines.filter(v => v.quantity > 0).map(v => <option key={v.id} value={v.id}>{v.name} ({v.quantity} left)</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-slate-600">Date</label>
          <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
        </div>
        <div>
          <label htmlFor="dose" className="block text-sm font-medium text-slate-600">Dose Number</label>
           <select id="dose" value={doseNumber} onChange={e => setDoseNumber(Number(e.target.value) as VaccinationRecord['doseNumber'])} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
            <option value={1}>1st Dose</option>
            <option value={2}>2nd Dose</option>
            <option value={3}>Booster</option>
          </select>
        </div>
        <button type="submit" className="flex justify-center items-center gap-2 w-full bg-blue-600 text-white py-2 px-4 rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
          <PlusIcon className="h-5 w-5" />
          Add Record
        </button>
      </form>
    </div>
  );
};

const VaccinationRecordsList: React.FC<{ records: VaccinationRecord[], citizenMap: Map<string, string>, vaccineMap: Map<string, string> }> = ({ records, citizenMap, vaccineMap }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredRecords = useMemo(() => {
        if (!searchTerm) return records;
        const lowercasedFilter = searchTerm.toLowerCase();
        return records.filter(record => {
            const citizenName = citizenMap.get(record.citizenId)?.toLowerCase() || '';
            const citizenId = record.citizenId.toLowerCase();
            return citizenName.includes(lowercasedFilter) || citizenId.includes(lowercasedFilter);
        });
    }, [records, searchTerm, citizenMap]);
    
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h3 className="text-xl font-bold text-slate-800">All Vaccination Records</h3>
                <div className="relative w-full md:w-auto">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                       <SearchIcon className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search by Citizen Name or ID..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="block w-full md:w-80 pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                    <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Record ID</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Citizen</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Vaccine</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Dose</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                    </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                    {filteredRecords.length > 0 ? filteredRecords.map((record, index) => (
                        <tr key={record.id} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{record.id}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{citizenMap.get(record.citizenId) || 'N/A'}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{vaccineMap.get(record.vaccineId) || 'N/A'}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{record.doseNumber === 3 ? 'Booster' : `${record.doseNumber}${record.doseNumber === 1 ? 'st' : 'nd'}`}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{record.date}</td>
                        </tr>
                        )) : (
                        <tr>
                            <td colSpan={5} className="px-6 py-4 text-center text-sm text-slate-500">No records found.</td>
                        </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const VaccinationRecords: React.FC<VaccinationRecordsProps> = ({ records, citizens, vaccines, addRecord, citizenMap, vaccineMap }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800 mb-6">Vaccination Records</h2>
      <VaccinationForm citizens={citizens} vaccines={vaccines} addRecord={addRecord} />
      <VaccinationRecordsList records={records} citizenMap={citizenMap} vaccineMap={vaccineMap} />
    </div>
  );
};

export default VaccinationRecords;