# Mengaktifkan role Admin

1. Supabase -> SQL Editor: jalankan bagian "Role-based access control" di `src/supabase/schema.sql`.
2. Daftarkan satu akun untuk admin lewat aplikasi.
3. Jalankan (ganti emailnya):
   insert into user_roles (user_id, role)
   select id, 'admin' from auth.users where email = 'admin@email.com'
   on conflict (user_id) do update set role = 'admin';
4. Sign out, lalu sign in lagi.

## Uji
- Admin: ada tombol "Admin" di home, bisa melihat dan menghapus trip user lain.
- Traveler: tidak ada tombol Admin, Profile menampilkan "traveler".
