
export interface Citizen {
  id: string;
  name: string;
  age: number;
  city: string;
}

export interface Vaccine {
  id: string;
  name: string;
  company: string;
  quantity: number;
}

export interface VaccinationRecord {
  id: string;
  citizenId: string;
  vaccineId: string;
  date: string;
  doseNumber: 1 | 2 | 3; // Example: Dose 1, 2, or booster
}
