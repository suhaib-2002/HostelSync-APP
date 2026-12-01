import type { OwnerProfile } from '@/types';

export const mockOwners: OwnerProfile[] = [
  {
    id: 'o1',
    fullName: 'Hassan Raza',
    email: 'hassan@example.com',
    phone: '+92 300 4444444',
    businessName: 'Palm Court Hostel',
    city: 'Lahore',
    verification: 'approved',
    verified: true,
  },
  {
    id: 'o2',
    fullName: 'Omar Farooq',
    email: 'omar@example.com',
    phone: '+92 333 5555555',
    businessName: 'CityView Apartments',
    city: 'Lahore',
    verification: 'pending',
    verified: false,
  },
];