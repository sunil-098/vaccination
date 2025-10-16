
import React, { useState, useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Citizen, Vaccine, VaccinationRecord } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CitizenManagement from './components/CitizenManagement';
import VaccineManagement from './components/VaccineManagement';
import VaccinationRecords from './components/VaccinationRecords';
import { PlusIcon } from './components/IconComponents';

type View = 'dashboard' | 'citizens' | 'vaccines' | 'records';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  
  const [citizens, setCitizens] = useLocalStorage<Citizen[]>('citizens', []);
  const [vaccines, setVaccines] = useLocalStorage<Vaccine[]>('vaccines', []);
  const [records, setRecords] = useLocalStorage<VaccinationRecord[]>('records', []);

  const addCitizen = (citizen: Omit<Citizen, 'id'>) => {
    setCitizens(prev => [...prev, { ...citizen, id: `CZN-${Date.now()}` }]);
  };

  const addVaccine = (vaccine: Omit<Vaccine, 'id'>) => {
    setVaccines(prev => [...prev, { ...vaccine, id: `VAC-${Date.now()}` }]);
  };

  const addRecord = (record: Omit<VaccinationRecord, 'id'>) => {
    const vaccineToUpdate = vaccines.find(v => v.id === record.vaccineId);
    if (vaccineToUpdate && vaccineToUpdate.quantity > 0) {
      setRecords(prev => [...prev, { ...record, id: `REC-${Date.now()}` }]);
      setVaccines(prev => prev.map(v => 
        v.id === record.vaccineId ? { ...v, quantity: v.quantity - 1 } : v
      ));
      return true;
    }
    alert('Vaccine out of stock or not found!');
    return false;
  };
  
  const citizenMap = useMemo(() => 
    new Map(citizens.map(c => [c.id, c.name])), 
  [citizens]);

  const vaccineMap = useMemo(() => 
    new Map(vaccines.map(v => [v.id, v.name])),
  [vaccines]);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard citizensCount={citizens.length} vaccinesCount={vaccines.length} recordsCount={records.length} />;
      case 'citizens':
        return <CitizenManagement citizens={citizens} addCitizen={addCitizen} />;
      case 'vaccines':
        return <VaccineManagement vaccines={vaccines} addVaccine={addVaccine} />;
      case 'records':
        return <VaccinationRecords 
                  records={records} 
                  citizens={citizens} 
                  vaccines={vaccines} 
                  addRecord={addRecord} 
                  citizenMap={citizenMap} 
                  vaccineMap={vaccineMap} 
                />;
      default:
        return <Dashboard citizensCount={citizens.length} vaccinesCount={vaccines.length} recordsCount={records.length} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header activeView={activeView} setActiveView={setActiveView} />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
