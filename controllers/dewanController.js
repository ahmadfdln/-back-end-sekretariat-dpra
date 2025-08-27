// controllers/dewanController.js
const pool = require('../config/db');

// GET: Ambil semua anggota dewan
exports.getAllDewan = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM anggota_dewan ORDER BY id DESC');
        res.status(200).json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Gagal mengambil data", error: error.message });
    }
};

// POST: Tambah anggota dewan
exports.createDewan = async (req, res) => {
    try {
        const { name, fraksi, dapil, komisi, jabatan } = req.body;
        let image_url = null;

        if (!name || !fraksi || !dapil || !komisi) {
            return res.status(400).json({ message: 'Nama, fraksi, dapil, dan komisi wajib diisi.' });
        }

        if (req.file) {
            image_url = `/uploads/${req.file.filename}`; // Simpan path file
        }

        const query = `
            INSERT INTO anggota_dewan (name, fraksi, dapil, komisi, jabatan, image_url)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const [result] = await pool.query(query, [
            name, fraksi, dapil, komisi, jabatan || null, image_url
        ]);

        res.status(201).json({ message: 'Data berhasil ditambahkan', insertedId: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Gagal menambahkan data", error: error.message });
    }
};

// PUT: Update anggota dewan
exports.updateDewan = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, fraksi, dapil, komisi, jabatan } = req.body;
        let image_url = req.body.image_url || null;

        if (!name || !fraksi || !dapil || !komisi) {
            return res.status(400).json({ message: 'Nama, fraksi, dapil, dan komisi wajib diisi.' });
        }

        if (req.file) {
            image_url = `/uploads/${req.file.filename}`;
        }

        const query = `
            UPDATE anggota_dewan
            SET name = ?, fraksi = ?, dapil = ?, komisi = ?, jabatan = ?, image_url = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `;
        const [result] = await pool.query(query, [
            name, fraksi, dapil, komisi, jabatan || null, image_url, id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Data tidak ditemukan.' });
        }

        res.status(200).json({ message: 'Data berhasil diperbarui' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Gagal memperbarui data", error: error.message });
    }
};

// DELETE: Hapus anggota dewan
exports.deleteDewan = async (req, res) => {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM anggota_dewan WHERE id = ?';
        const [result] = await pool.query(query, [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Data tidak ditemukan.' });
        }

        res.status(200).json({ message: 'Data berhasil dihapus' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Gagal menghapus data", error: error.message });
    }
};
