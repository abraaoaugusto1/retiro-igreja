export interface RegistrationData {
  id: string;
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    age: number;
    photo?: string;
  };
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  churchInfo: {
    isMember: boolean;
    church?: string;
  };
  specialNeeds: {
    dietaryRestrictions: string;
    specialRequirements: string;
    accessibility: boolean;
  };
  address: {
    street: string;
    neighborhood: string;
    postalCode: string;
  };
  registrationDate: string;
  paymentStatus: 'pending' | 'completed';
  pixcode: string;
}

export interface FormData extends Omit<RegistrationData, 'id' | 'registrationDate' | 'paymentStatus'> {}