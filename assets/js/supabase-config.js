const SUPABASE_URL = 'https://jncabyhpskcwpspxkdep.supabase.co'; // punyamu
const SUPABASE_KEY = 'sb_publishable_TnH9-25tO9rynBl9aP7t1w__luJsqVA';

const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Fungsi SIMPAN ke tabel riwayat_csv
// Fungsi SIMPAN ke tabel riwayat_csv
async function simpanRiwayatCSV(namaFile, dataHasilParse) {
  const user = JSON.parse(localStorage.getItem('kai_user')) || {};
  const namaPengupload = user.nama || user.name || user.username || user.email || '-';

  const { data, error } = await db
    .from('riwayat_csv')
    .insert([
      {
        nama_file: namaFile,
        isi_data: dataHasilParse,
        diupload_oleh: namaPengupload
      }
    ]);

  if (error) {
    console.error('Gagal menyimpan:', error.message);
    alert('Gagal menyimpan ke database: ' + error.message);
    return false;
  }

  console.log('Berhasil disimpan ke Supabase!');
  return true;
}

// Fungsi AMBIL semua riwayat untuk halaman database-riwayat.html
async function ambilRiwayatCSV() {
  const { data, error } = await db
    .from('riwayat_csv')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Gagal mengambil riwayat:', error.message);
    return [];
  }

  return data;
}
