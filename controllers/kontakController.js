const db = require('../config/db');

// CREATE Pesan
const createPesanKontak = async (req, res) => {
  const { nama, email, subjek, pesan } = req.body;

  if (!nama || !email || !subjek || !pesan) {
    return res.status(400).json({ message: 'Semua field harus diisi.' });
  }

  try {
    // created_at otomatis NOW()
    const sql = `
      INSERT INTO kontak (nama, email, subjek, pesan, created_at, is_read)
      VALUES (?, ?, ?, ?, NOW(), 0)
    `;
    const [result] = await db.query(sql, [nama, email, subjek, pesan]);

    res.status(201).json({
      message: 'Pesan berhasil terkirim!',
      id: result.insertId,
      created_at: new Date(),
    });
  } catch (err) {
    console.error('Error inserting data:', err);
    res.status(500).json({ message: 'Gagal menyimpan pesan ke database.' });
  }
};

// READ Pesan
const getPesanKontak = async (req, res) => {
  try {
    const sql = 'SELECT * FROM kontak ORDER BY id DESC';
    const [results] = await db.query(sql);
    res.json(results);
  } catch (err) {
    console.error('Error fetching data:', err);
    res.status(500).json({ message: 'Gagal mengambil data dari database.' });
  }
};

// READ Jumlah pesan belum dibaca
const getUnreadPesanCount = async (req, res) => {
  try {
    const sql = 'SELECT COUNT(*) AS unreadCount FROM kontak WHERE is_read = 0';
    const [rows] = await db.query(sql);
    res.json({ unreadCount: rows[0].unreadCount || 0 });
  } catch (err) {
    console.error('Error fetching unread messages count:', err);
    res.status(500).json({ message: 'Gagal mengambil data.' });
  }
};

// UPDATE Tandai pesan sudah dibaca
const markPesanAsRead = async (req, res) => {
  const { id } = req.params;
  try {
    const sql = 'UPDATE kontak SET is_read = 1 WHERE id = ?';
    await db.query(sql, [id]);
    res.json({ message: 'Pesan telah ditandai sudah dibaca.' });
  } catch (err) {
    console.error('Error updating pesan status:', err);
    res.status(500).json({ message: 'Gagal memperbarui status pesan.' });
  }
};

module.exports = {
  createPesanKontak,
  getPesanKontak,
  getUnreadPesanCount,
  markPesanAsRead,
};
