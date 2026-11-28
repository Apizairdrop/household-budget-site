// Real figures used across the site. Every number below comes from the
// research pack (household-budget-research.md, checked 28 Nov 2026):
// BPS Susenas March 2026 (national) and BPS regency/city releases 2025,
// plus UMP 2026 under PP 49/2025. No invented statistics here.

export const BPS_NATIONAL = {
  label: 'BPS Susenas, Maret 2026',
  perCapitaPerMonth: 1650000,
  foodPerCapita: 825308,
  nonFoodPerCapita: 831974,
  urbanFood: 882721,
  urbanNonFood: 1020276,
  ruralFood: 738873,
  ruralNonFood: 548486,
};

// Per-capita monthly spending (Rp) in six BPS regency/city releases, 2025.
export const BPS_REGIONS = [
  { name: 'Kota Medan', total: 1949176, foodShare: 45.12, note: 'Non-makanan lebih besar sejak 2021 (sekitar 56%).' },
  { name: 'Kab. Tanah Bumbu', total: 1863785, foodShare: 49.12, note: 'Makanan jadi Rp306.862; perumahan Rp470.921.' },
  { name: 'Kab. Kepahiang', total: 1451475, foodShare: 50.86, note: 'Fasilitas rumah tangga Rp306.485.' },
  { name: 'Kab. Indragiri Hulu', total: 1354159, foodShare: 53.3, note: 'Makanan jadi 11,25% dari total belanja.' },
  { name: 'Kab. Bengkulu Selatan', total: 1315523, foodShare: 50.12, note: 'Makanan dan non-makanan hampir seimbang.' },
  { name: 'Kab. Serang', total: 1280306, foodShare: 56.73, note: 'Perumahan Rp298.956; makanan jadi Rp223.214.' },
  { name: 'Kab. Lampung Selatan', total: 1189939, foodShare: 57.26, note: 'Makanan jadi 15,13%; rokok 8,30%.' },
];

// The single biggest spending items BPS reports, used by the explorer.
export const BPS_TOP_ITEMS = [
  { group: 'Makanan', item: 'Makanan & minuman jadi', detail: 'Item makanan terbesar hampir di semua daerah: Rp152.487–Rp306.862 per kapita/bulan.' },
  { group: 'Makanan', item: 'Rokok', detail: 'Rp94.000–Rp113.570 per kapita/bulan; 8,30–8,39% dari total belanja.' },
  { group: 'Makanan', item: 'Beras & serealia', detail: 'Beras sekitar 7,14% dari total belanja; serealia Rp85.551 di Bengkulu Selatan.' },
  { group: 'Non-makanan', item: 'Perumahan & fasilitas rumah tangga', detail: 'Item non-makanan terbesar di semua daerah: Rp298.956–Rp470.921 per kapita/bulan.' },
  { group: 'Non-makanan', item: 'Barang & jasa lainnya', detail: 'Rp130.858–Rp216.938 per kapita/bulan.' },
  { group: 'Non-makanan', item: 'Barang tahan lama', detail: 'Sekitar Rp102.481 per kapita/bulan di Tanah Bumbu.' },
];

// UMP 2026 (Rp/month), PP 49/2025. Announced Dec 2025, effective 1 Jan 2026.
export const UMP_2026 = [
  { province: 'DKI Jakarta', value: 5729876, rise: 6.17, note: 'UMP tertinggi se-Indonesia' },
  { province: 'Banten', value: 3100881, rise: 6.74, note: '' },
  { province: 'Jawa Timur', value: 2446881, rise: 6.11, note: '' },
  { province: 'DI Yogyakarta', value: 2417495, rise: 6.78, note: '' },
  { province: 'Jawa Tengah', value: 2327386, rise: 7.28, note: '' },
  { province: 'Jawa Barat', value: 2317601, rise: 5.77, note: '' },
];

export const UMK_JABODETABEK = [
  { area: 'Kota Depok', value: 5522662 },
  { area: 'Kota Bogor', value: 5437203 },
  { area: 'Kota Tangerang', value: 5399405 },
  { area: 'Kab. Bogor', value: 5161769 },
];

// Worked example: a 4-person household. The TOTAL equals the BPS national
// per-capita figure x 4 (Rp1.650.000 x 4 = Rp6.600.000). The split across
// lines is an example allocation the user is meant to edit, labelled so.
export const EXAMPLE_HOUSEHOLD_SIZE = 4;
export const EXAMPLE_EXPENSES = [
  { id: 'bahan', label: 'Belanja bahan makanan', amount: 1800000, kind: 'need', tip: 'Belanja mingguan di pasar bisa memangkas 10–15% dari belanja bahan makanan.' },
  { id: 'jajan', label: 'Makan di luar & jajan', amount: 900000, kind: 'want', tip: 'Ini item makanan terbesar menurut BPS — masak bekal 3x seminggu terasa di dompet.' },
  { id: 'rumah', label: 'Perumahan, listrik & air', amount: 1500000, kind: 'need', tip: 'Item non-makanan terbesar menurut BPS di semua daerah.' },
  { id: 'transport', label: 'Transportasi', amount: 700000, kind: 'need', tip: 'Bandingkan ongkos harian ojek online vs TransJakarta / KRL untuk rute tetap.' },
  { id: 'sekolah', label: 'Pendidikan anak', amount: 600000, kind: 'need', tip: 'Pisahkan SPP dari uang saku agar tidak tercampur dengan belanja harian.' },
  { id: 'sehat', label: 'Kesehatan', amount: 300000, kind: 'need', tip: 'Iuran BPJS Kesehatan kelas III Rp35.000 per orang per bulan (2026).' },
  { id: 'pakaian', label: 'Pakaian & alas kaki', amount: 200000, kind: 'want', tip: 'Anggaran pakaian paling mudah dipangkas saat bulan sedang ketat.' },
  { id: 'komunikasi', label: 'Pulsa, internet & langganan', amount: 300000, kind: 'want', tip: 'Satu langganan streaming bersama keluarga lebih murah daripada tiga akun.' },
  { id: 'lain', label: 'Hiburan & lain-lain', amount: 300000, kind: 'want', tip: 'Sisihkan hiburan sebagai pos tetap — tanpa pos, ia bocor dari pos lain.' },
];

export const INCOME_PRESETS = [
  { id: 'ump-jakarta', label: 'Satu UMP DKI Jakarta 2026', income: 5729876 },
  { id: 'dua-penghasilan', label: 'Dua penghasilan (contoh Rp9.500.000)', income: 9500000 },
  { id: 'ump-jateng', label: 'Satu UMP Jawa Tengah 2026', income: 2327386 },
];
