const db = require('../config/db');
const PORT = 5000;

// Fungsi untuk mendapatkan semua berita dari database
const getAllBerita = async (req, res) => {
  try {
    const query = "SELECT * FROM berita ORDER BY tanggal DESC";
    const [berita] = await db.query(query);
    res.json(berita);
  } catch (error) {
    console.error("Error saat mengambil data berita:", error);
    res.status(500).json({ message: "Gagal mengambil data dari server" });
  }
};

// Fungsi BARU untuk mendapatkan satu berita berdasarkan ID
const getBeritaById = async (req, res) => {
  const { id } = req.params;
  try {
    const query = "SELECT * FROM berita WHERE id = ?";
    const [berita] = await db.query(query, [id]);

    if (berita.length > 0) {
      res.json(berita[0]);
    } else {
      res.status(404).json({ message: "Berita tidak ditemukan" });
    }
  } catch (error) {
    console.error(`Error saat mengambil berita dengan ID ${id}:`, error);
    res.status(500).json({ message: "Gagal mengambil data dari server" });
  }
};

// Fungsi untuk menambahkan berita baru ke database
const addBerita = async (req, res) => {
  const { judul, kategori, isi, penulis } = req.body;

  if (!judul || !kategori || !isi || !penulis || !req.file) {
    return res.status(400).json({ message: 'Semua field harus diisi, termasuk gambar.' });
  }

  const kutipan = isi.replace(/<[^>]*>?/gm, '').substring(0, 150) + '...';
  const gambarPath = `http://localhost:${PORT}/uploads/${req.file.filename}`;

  try {
    const query = "INSERT INTO berita (judul, kutipan, isi, kategori, gambar, penulis) VALUES (?, ?, ?, ?, ?, ?)";
    const values = [judul, kutipan, isi, kategori, gambarPath, penulis];
    
    const [result] = await db.query(query, values);
    
    res.status(201).json({ message: 'Berita berhasil ditambahkan', id: result.insertId });

  } catch (error) {
    console.error("Error saat menambahkan berita:", error);
    res.status(500).json({ message: "Gagal menyimpan data ke server" });
  }
};

// Ekspor semua fungsi
module.exports = {
  getAllBerita,
  getBeritaById,
  addBerita,
};
