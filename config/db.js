const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'db_berita_dpra'
});

// Cek koneksi 
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log('Koneksi ke database berhasil');
    connection.release();
  } catch (err) {
    console.error('Gagal terhubung ke database:');
    console.error('Code:', err.code || 'Tidak ada');
    console.error('Message:', err.message || 'Tidak ada');
    console.error('Stack:', err.stack || 'Tidak ada');
  }
})();

module.exports = pool;
