# PANDUAN MODUL 6 — Triply (Push Notification)

Dasar kode: `src` dari teman (versi Modul 5 + pengingat H-3 + tanggal berangkat + budget). **Proyek memakai Expo SDK 58** (Expo Go iPhone juga SDK 58, jadi cocok). Kode sudah dicek terhadap paket SDK 58 (expo-notifications ~58.1, React Native 0.88): tsc bersih dan web export berhasil. Modul 6 menambah **push jarak jauh + perutean notifikasi** di atas itu.

## 0. RUBRIK MODUL 6 → YANG ADA DI TRIPLY
Codelab 1–3 = 30% · Tugas Pekan Demo = 70%
| Kriteria | Bobot | Yang memenuhi di Triply | Di mana |
|---|---|---|---|
| Pemberitahuan Lokal & Terjadwal | 5% | Pengingat H-3 pukul 09:00 saat Save trip; tombol "Remind me in 5 seconds"; batalkan by id | `notificationService.ts`, `push.tsx` |
| Pendaftaran Token Push | 5% | Cek perangkat fisik → channel Android → izin → `getExpoPushTokenAsync` → simpan ke Supabase `push_tokens` | `pushService.ts`, `push.tsx` |
| Pengujian Push Jarak Jauh | 10% | Tombol "Push → Saved trips / Nearby" (POST ke Expo Push Service) atau tempel token di https://expo.dev/notifications | `sendTestPush` |
| Penerima Pemberitahuan & Perutean | 15% | Listener foreground + background + cold start → `routeFromNotification` → `router.push(data.screen)` | `app/_layout.tsx`, `notificationRouter.ts` |
| Jawab Pertanyaan | 15% | bagian 5 | |
| Selesaikan Tantangan (kode langsung) | 20% | bagian 6 | |
Tidak ada PDF di rubrik Modul 6. (Dokumentasi PDF bisa dibuatkan lagi kalau aslab minta.)

## 1. ⚠️ PENTING: EXPO GO vs DEVELOPMENT BUILD
Dokumentasi Expo: *"In SDK 53 and later, Expo Go does not support push notifications functionality, so to test push you should use a development build."* Kode `expo-notifications` juga melempar error di **Expo Go Android** saat ambil token push. Modul menyebut Expo Go, tapi proyek kita SDK 58.
| Yang didemokan | Expo Go | Development build |
|---|---|---|
| Notifikasi lokal / terjadwal (H-3, 5 detik, batalkan) | umumnya bisa | bisa |
| Token push + push jarak jauh + ketuk-untuk-buka | **tidak bisa di Android** (pesan error tampil di layar, app tidak crash) | bisa |
Saran: **tanyakan ke aslab** metode demo yang dipakai. Kalau harus tampil token & push sungguhan, buat development build (bagian 2). **iPhone:** di kode expo-notifications, Expo Go iOS hanya memberi *peringatan* (di Android langsung error), jadi coba dulu Register di Expo Go iPhone; belum tentu berhasil karena dokumentasi tetap menyatakan tidak didukung. Development build iOS butuh **Apple Developer Program (berbayar)** untuk kunci push APNs; development build **Android** gratis (EAS + Firebase). Kalau salah satu anggota punya HP Android, pakai itu untuk demo push.

## 2. SETUP
```powershell
npx expo install expo-notifications expo-device expo-constants expo-clipboard
```
(`expo install` otomatis memilih versi yang cocok dengan SDK 58.)
**a. Supabase:** jalankan blok `[M6] Tabel push_tokens` di `supabase/schema.sql` sekali (SQL Editor).
**b. app.json** — tambah plugin dan (setelah `eas init`) projectId:
```json
"plugins": [ "expo-router", "expo-notifications", ... ],
"extra": { "eas": { "projectId": "ISI-DARI-eas-init" } },
"android": { ..., "googleServicesFile": "./google-services.json" }
```
**c. Development build (Android):**
```powershell
npm i -g eas-cli
eas login
eas init                                   # membuat projectId
eas build --profile development --platform android   # (eas build:configure dulu kalau diminta)
npx expo start --dev-client
```
**d. Firebase/FCM (sekali per proyek):** buat proyek Firebase → daftarkan app Android (package name sama dengan di app.json) → unduh `google-services.json` ke root proyek → buat **Service Account Key** (Admin SDK JSON) → unggah lewat `eas credentials` (FCM V1). Kunci service account tidak pernah dimasukkan ke kode app.
Tes utama di **ponsel fisik** (emulator tidak punya token).

## 3. PEMBAGIAN FILE (merge: Adi → Idris → Arif)
| Siapa | Peran | File baru / diubah |
|---|---|---|
| **Adi** | Logika push & data | `services/pushService.ts` (baru), `services/notificationRouter.ts` (baru), `types/push.ts` (baru), `services/notificationService.ts` (+`screen` di data, +`scheduleTestReminder`, +`countScheduledReminders`), `supabase/schema.sql` (+`push_tokens`) |
| **Idris** | Layar Notifications | `app/(app)/push.tsx` (baru), `components/TokenBox.tsx` (baru), `styles/push.styles.ts` (baru) |
| **Arif** | Perutean & navigasi | `app/_layout.tsx` (listener foreground/background/cold start), `app/(app)/_layout.tsx` (+Stack.Screen `push`), `app/(app)/index.tsx` (+tombol Alerts), `styles/landing.styles.ts` (perbaikan `absoluteFill`), `app.json` (plugin + projectId) |
Branch: `feat/adi-m6`, `feat/idris-m6`, `feat/arif-m6`. Upload via web GitHub lalu merge berurutan.
Catatan: `landing.styles.ts` — `StyleSheet.absoluteFillObject` sudah dihapus di React Native 0.86 (tsc error, gambar kartu kota bisa tidak penuh), diganti `absoluteFill`.

## 4. ALUR SINGKAT
**Token (3-arah):** tekan Register → `setupDeviceAndChannel` (web/emulator ditolak; Android buat channel `default` importance MAX) → `getPermissionsAsync` → kalau belum granted `requestPermissionsAsync` → `getExpoPushTokenAsync({ projectId })` → `ExponentPushToken[...]` → `saveTokenToBackend` (upsert `push_tokens`).
**Kirim push:** `sendTestPush(token, '/trips')` → POST `https://exp.host/--/api/v2/push/send` dengan `{ to, title, body, sound, channelId, data: { screen } }` → Expo Push Server → FCM/APNs → HP.
**Perutean:** ketuk notifikasi → ada tiga pintu masuk:
| Kondisi app | Pendeteksi | Di kode |
|---|---|---|
| Foreground (terbuka) | `addNotificationReceivedListener` | banner tampil berkat `setNotificationHandler` (`setupNotifications`) |
| Background (diminimalkan) | `addNotificationResponseReceivedListener` | ketuk → `handleResponse` |
| Cold start (mati) | `getLastNotificationResponseAsync()` | dicek sekali saat user sudah login |
Semua berakhir di `routeFromNotification(data, router)` → `getTargetScreen` (validasi daftar putih; kosong/tidak dikenal → `/`) → `router.push(screen)` (ke `/` pakai `replace`).
**Lokal:** `scheduleNotificationAsync` mengembalikan **id** → disimpan di state `testId` → `cancelScheduledNotificationAsync(id)` membatalkan hanya notifikasi itu. Pengingat trip memakai id = id trip.

## 5. KEMUNGKINAN PERTANYAAN (15%)
1. **Beda notifikasi lokal vs push?** Lokal dipicu perangkat sendiri, jalan offline (alarm). Push dipicu server lewat internet (kurir).
2. **Apa itu ExponentPushToken?** Alamat unik perangkat+app; server butuh itu untuk tahu ke mana kirim.
3. **Kenapa harus perangkat fisik (`Device.isDevice`)?** Emulator tidak punya chip/antena push; tidak dapat token valid.
4. **Apa itu notification channel? Kenapa wajib?** Android 8+ mengelompokkan notifikasi; tiap channel atur suara, getar, prioritas. Tanpa channel notifikasi diblokir. `AndroidImportance.MAX` = banner + suara + getar.
5. **Kenapa cek izin dulu baru request?** OS tidak mengizinkan app mengirim notifikasi tanpa persetujuan; cek `getPermissionsAsync` supaya tidak memunculkan dialog berulang.
6. **Fungsi Expo Push Service / FCM / APNs?** Expo satu API; meneruskan ke FCM (Android) atau APNs (iOS).
7. **Kenapa perlu Firebase kalau Expo yang kirim?** FCM V1 mewajibkan pengirim terotentikasi sebagai proyek terdaftar; kredensial diunggah sekali ke EAS.
8. **Apa itu `trigger`? Beda `null`, `seconds`, date, daily?** `null` = langsung; `TIME_INTERVAL seconds` = N detik lagi; `DATE` = pada tanggal itu (H-3); `DAILY hour/minute` = berulang tiap hari.
9. **Kenapa `setNotificationHandler`?** Default OS menyembunyikan notifikasi saat app di depan; handler memberi tahu boleh tampil (banner/daftar/suara).
10. **Tiga kondisi app dan listenernya?** Lihat tabel bagian 4.
11. **Apa isi `response.notification.request.content.data`?** Muatan kustom (`screen`, `tripId`).
12. **Kenapa `screen` divalidasi daftar putih?** Muatan push dari luar tidak bisa dipercaya; mencegah membuka rute sembarang. Selain itu → Home.
13. **Kenapa listener dibersihkan dengan `.remove()`?** Mencegah kebocoran memori dan listener ganda ("zombie").
14. **Kenapa listener hanya aktif setelah login?** Route guard Modul 4 bisa mengalihkan ke login; perutean sebelum user siap bisa bentrok. Efek bergantung `[loading, user]`.
15. **Kenapa ada `lastRouted`?** Satu ketukan bisa terlapor dua kali (cold start + listener); kunci `identifier + date` mencegah dobel navigasi.
16. **Kenapa id notifikasi harus disimpan?** Hanya dengan id kita bisa membatalkan satu notifikasi; tanpa id harus `cancelAll`.
17. **Beda `cancelScheduledNotificationAsync` vs `cancelAllScheduledNotificationsAsync` vs `dismissAllNotificationsAsync`?** Satu by id; semua yang terjadwal; membersihkan notifikasi yang sudah tampil di tray.
18. **Kenapa token disimpan di Supabase?** Diagram langkah 3: backend perlu token untuk mengirim push nanti; RLS membatasi per user.
19. **Mengapa notifikasi H-3 bisa tetap muncul saat app ditutup?** Dijadwalkan di sistem operasi, bukan di proses app.
20. **Kenapa Expo Go tidak bisa push?** Sejak SDK 53 push dihapus dari Expo Go; wajib development build.

## 6. KEMUNGKINAN DISURUH EDIT (20%) — salin langsung
**a. (Codelab 1) Alarm harian jam tertentu** — ganti `trigger` di `scheduleTestReminder`:
```ts
const trigger = { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: 8, minute: 0 };
```
(`Notifications` di file ini adalah hasil `loadNotifications()`.) Mingguan: `type: WEEKLY, weekday: 2, hour: 8, minute: 0`.
**b. Ubah delay uji coba** → `scheduleTestReminder(10)` di `push.tsx` (`handleSchedule`).
**c. Ubah H-3 jadi H-1 / jam lain** → `notificationService.ts`: `REMINDER_DAYS_BEFORE = 1`, `REMINDER_HOUR = 8`.
**d. (Codelab 2) Batalkan semua + bersihkan tray:**
```ts
await Notifications.cancelAllScheduledNotificationsAsync();
await Notifications.dismissAllNotificationsAsync();
```
**e. (Codelab 3) Tambah layar tujuan baru** → `notificationRouter.ts`: tambahkan `'/result'` dst ke `ALLOWED_SCREENS`.
**f. Fallback ke layar lain, bukan Home** → `DEFAULT_SCREEN = '/trips'` (dan di `routeFromNotification` kondisi `replace` ikut menyesuaikan).
**g. Ketuk notifikasi membuka layar berdasarkan field lain** (mis. `data.type`):
```ts
const type = data?.type;
if (type === 'nearby') return '/nearby';
```
tambahkan di `getTargetScreen` sebelum `return DEFAULT_SCREEN`.
**h. Kirim push ke layar ketiga** → `push.tsx`: salin satu `<PrimaryButton ... onPress={() => handleSendPush('/profile')} />` (pastikan `/profile` ada di daftar putih).
**i. Ubah judul/isi push** → `pushService.ts`, `sendTestPush` (`title`, `body`).
**j. Ubah getar/suara channel** → `setupDeviceAndChannel`: `importance: Notifications.AndroidImportance.HIGH`, `vibrationPattern: [0, 500]`, `sound: 'default'`.
**k. Tampilkan log data notifikasi di layar** → di `_layout.tsx` ganti `console.log` listener foreground menjadi `Alert.alert(title, body)` (import `Alert` dari react-native).
**l. Handler foreground tanpa suara** → `notificationService.ts` `setupNotifications`: `shouldPlaySound: false`.
**m. Badge** → `shouldSetBadge: true` + `Notifications.setBadgeCountAsync(1)`.
**n. Teks pesan status/tombol** → `push.tsx`. **Judul header** → `(app)/_layout.tsx` (`title: 'Notifications'`).
**o. Tombol Alerts di home** → `(app)/index.tsx` (ikon `notifications`, label `Alerts`).
**Kamus:** "token/izin/channel" → `pushService.ts` · "kirim push" → `sendTestPush` · "ketuk/arahkan/layar tujuan" → `notificationRouter.ts` + `app/_layout.tsx` · "jadwal/pengingat/trigger" → `notificationService.ts` · "layar Alerts" → `push.tsx`.

## 7. TES SEBELUM DEMO (HP fisik, development build)
1. Login → Alerts → **Register this device**: token tampil, pesan "saved to the backend" (cek tabel `push_tokens` di Supabase). Salin token.
2. **Push → Saved trips**: kirim, app di **foreground** → banner muncul (log foreground). Ketuk → buka Saved trips.
3. Kirim lagi, app di **background** (tekan Home) → ketuk notifikasi → Saved trips terbuka.
4. Kirim lagi, **matikan app total** (swipe) → ketuk notifikasi → app terbuka langsung ke Saved trips (cold start).
5. Kirim dengan payload tanpa `screen` (lewat https://expo.dev/notifications, Data = `{}`) → masuk Home.
6. **Remind me in 5 seconds** → muncul; ulangi lalu **Cancel** sebelum 5 detik → tidak muncul; "Scheduled reminders" naik/turun.
7. Save trip bertanggal besok → pengingat singkat muncul; ketuk → Saved trips.
8. Tolak izin → pesan "Permission denied" (tidak crash). Di Expo Go Android → pesan "Push needs a development build".

## 8. VIBE CODING REFLECTION (wajib didokumentasikan, isi dengan pengalaman kalian sendiri)
Kerangka dari modul: **1. Strategi · 2. Prompt · 3. Evaluasi · 4. Debugging · 5. Pemahaman.**
Draf bagian **Pemahaman** (bahasa sendiri, sesuaikan): *"`routeFromNotification` menerima `data` muatan notifikasi dan objek router. Ia membaca `data.screen`, memeriksanya terhadap daftar layar yang diizinkan, dan kalau kosong atau tidak dikenal memakai layar cadangan (Home). Fungsi ini dipanggil dari tiga tempat di `_layout.tsx`: saat user mengetuk notifikasi ketika app di background (response listener), saat app dibuka dari keadaan mati (`getLastNotificationResponseAsync`), dan foreground hanya dicatat lalu banner tampil lewat notification handler. Listener hanya dipasang setelah login dan dibersihkan lewat `.remove()`."*
Untuk Strategi/Prompt/Evaluasi/Debugging: tulis apa yang benar-benar kalian lakukan (mis. memeriksa tipe `getLastNotificationResponseAsync` di dokumentasi Expo, menguji tiga kondisi di HP).

## 9. TROUBLESHOOTING
| Gejala | Solusi |
|---|---|
| Peringatan `getLastNotificationResponseAsync is deprecated` | Hanya peringatan: modul memakai versi `Async`, pengganti barunya `getLastNotificationResponse()` (sinkron). Tidak perlu diubah untuk demo |
| `Cannot find module 'expo-notifications'` / `expo-clipboard` | `npx expo install expo-notifications expo-device expo-constants expo-clipboard` lalu `npx expo start -c` |
| Pesan "Push needs a development build" | Expo Go (Android) tidak mendukung push SDK 53+; pakai development build (bagian 2c) |
| `No "projectId" found` | jalankan `eas init`, pastikan `extra.eas.projectId` ada di app.json |
| Token ada, push tidak sampai (Android) | FCM V1 belum diunggah di EAS (`eas credentials`) atau `google-services.json` belum terpasang di build |
| Token gagal disimpan | tabel `push_tokens` belum dibuat (jalankan SQL bagian 2a) |
| Banner tidak muncul saat app terbuka | `setupNotifications()` harus dipanggil di `app/_layout.tsx` (sudah ada) |
| Ketuk notifikasi tidak pindah layar | `data.screen` tidak ada di daftar putih → masuk Home; cek `ALLOWED_SCREENS` |
| Pengingat tidak muncul di web | notifikasi hanya di aplikasi HP, bukan browser |
