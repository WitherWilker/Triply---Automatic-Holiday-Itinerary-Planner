# Triply — Automatic Holiday Itinerary Planner

> Plan Less. Travel More.

Aplikasi mobile (Expo SDK 58, React Native, TypeScript) yang membuat itinerary liburan otomatis. Proyek kelompok Pemrograman Mobile.

## Tim
Pemilik tiap file tertulis di baris pertamanya: [ADI], [IDRIS], [ARIF].

## Fitur
Login dan role admin (Supabase), planner itinerary, simpan trip, cuaca (Open-Meteo), destinasi terdekat (lokasi), notifikasi lokal dan push.

## Menjalankan
1. `npm install`
2. Salin `.env.example` menjadi `.env`, isi URL dan anon key Supabase.
3. Jalankan `src/supabase/schema.sql` di Supabase SQL Editor.
4. `npx expo start -c`

Push notification di Android butuh development build, lihat `PANDUAN_MODUL6.md`. Role admin: `PANDUAN_ROLE_ADMIN.md`.
