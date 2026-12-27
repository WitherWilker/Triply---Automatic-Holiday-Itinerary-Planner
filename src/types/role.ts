// Peran pengguna (sama dengan nilai kolom user_roles.role)
export type UserRole = 'admin' | 'traveler';

// Satu baris hasil fungsi admin_list_trips()
export interface AdminTrip {
  id: string;
  email: string;
  city: string;
  days: number;
  status: string;
  created_at: string;
}
