import React, { useState, useMemo, useEffect } from 'react';
import { db } from './firebase';
import { collection, onSnapshot, addDoc, doc, runTransaction } from 'firebase/firestore';
import type { Citizen, Vaccine, VaccinationRecord } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CitizenManagement from './components/CitizenManagement';
import VaccineManagement from './components/VaccineManagement';
import VaccinationRecords from './components/VaccinationRecords';

type View = 'dashboard' | 'citizens' | 'vaccines' | 'records';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  
  const [citizens, setCitizens] = useState<Citizen[]>([]);
  const [vaccines, setVaccines] = useState<Vaccine[]>([]);
  const [records, setRecords] = useState<VaccinationRecord[]>([]);

  useEffect(() => {
    const unsubscribeCitizens = onSnapshot(collection(db, 'citizens'), (snapshot) => {
      const citizensData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Citizen));
      setCitizens(citizensData);
    });
    const unsubscribeVaccines = onSnapshot(collection(db, 'vaccines'), (snapshot) => {
      const vaccinesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Vaccine));
      setVaccines(vaccinesData);
    });
    const unsubscribeRecords = onSnapshot(collection(db, 'records'), (snapshot) => {
      const recordsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as VaccinationRecord));
      setRecords(recordsData);
    });

    return () => {
      unsubscribeCitizens();
      unsubscribeVaccines();
      unsubscribeRecords();
    };
  }, []);

  const addCitizen = async (citizen: Omit<Citizen, 'id'>) => {
    try {
      await addDoc(collection(db, "citizens"), citizen);
    } catch (e) {
      console.error("Error adding citizen: ", e);
      alert('Failed to add citizen.');
    }
  };

  const addVaccine = async (vaccine: Omit<Vaccine, 'id'>) => {
    try {
        await addDoc(collection(db, "vaccines"), vaccine);
    } catch (e) {
        console.error("Error adding vaccine: ", e);
        alert('Failed to add vaccine.');
    }
  };

  const addRecord = async (record: Omit<VaccinationRecord, 'id'>): Promise<boolean> => {
    const vaccineRef = doc(db, "vaccines", record.vaccineId);
    try {
        await runTransaction(db, async (transaction) => {
            const vaccineDoc = await transaction.get(vaccineRef);
            if (!vaccineDoc.exists()) {
                throw new Error("Vaccine not found!");
            }
            const newQuantity = vaccineDoc.data().quantity - 1;
            if (newQuantity < 0) {
                throw new Error("Vaccine out of stock!");
            }
            transaction.update(vaccineRef, { quantity: newQuantity });
            transaction.set(doc(collection(db, "records")), record);
        });
        return true;
    } catch (error) {
        console.error("Error adding record: ", error);
        alert(`Failed to add record: ${error instanceof Error ? error.message : String(error)}`);
        return false;
    }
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