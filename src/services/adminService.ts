// Operasi khusus Admin. Pengecekan hak akses dilakukan di database (lihat supabase/schema.sql).
import { supabase } from '../lib/supabase';
import { AdminTrip, UserRole } from '../types/role';

// Tidak ada baris di user_roles = traveler
export async function fetchRole(userId: string): Promise<UserRole> {
  const { data, error } = await supabase.from('user_roles').select('role').eq('user_id', userId).maybeSingle();
  if (error) {
    return Promise.reject(new Error(error.message));
  }
  return data?.role === 'admin' ? 'admin' : 'traveler';
}

export async function fetchAllTrips(): Promise<AdminTrip[]> {
  const { data, error } = await supabase.rpc('admin_list_trips');
  if (error) {
    return Promise.reject(new Error(error.message));
  }
  return data as AdminTrip[];
}

export async function adminDeleteTrip(tripId: string): Promise<void> {
  const { error } = await supabase.rpc('admin_delete_trip', { trip_id: tripId });
  if (error) {
    return Promise.reject(new Error(error.message));
  }
}
