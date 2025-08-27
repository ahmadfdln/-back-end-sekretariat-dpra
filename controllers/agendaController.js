const db = require('../config/db');

// Ambil semua agenda
exports.getAgenda = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM agenda ORDER BY tanggal DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Ambil agenda by ID
exports.getAgendaById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM agenda WHERE id = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ message: "Agenda tidak ditemukan" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Tambah agenda
exports.createAgenda = async (req, res) => {
  try {
    const { judul, deskripsi, tanggal, waktu, tempat, kategori, status, peserta } = req.body;
    const [result] = await db.query(
      "INSERT INTO agenda (judul, deskripsi, tanggal, waktu, tempat, kategori, status, peserta) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [judul, deskripsi, tanggal, waktu, tempat, kategori, status || 'upcoming', peserta || 0]
    );
    res.json({ message: "Agenda berhasil ditambahkan", id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update agenda
exports.updateAgenda = async (req, res) => {
  try {
    const { id } = req.params;
    const { judul, deskripsi, tanggal, waktu, tempat, kategori, status, peserta } = req.body;
    await db.query(
      "UPDATE agenda SET judul=?, deskripsi=?, tanggal=?, waktu=?, tempat=?, kategori=?, status=?, peserta=? WHERE id=?",
      [judul, deskripsi, tanggal, waktu, tempat, kategori, status, peserta, id]
    );
    res.json({ message: "Agenda berhasil diperbarui" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Hapus agenda
exports.deleteAgenda = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM agenda WHERE id=?", [id]);
    res.json({ message: "Agenda berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
