// routes/beritaRoutes.js

const express = require('express');
const router = express.Router();

// Impor controller dan middleware
const { getAllBerita, getBeritaById, addBerita } = require('../controllers/beritaController');
const upload = require('../middleware/uploadMiddleware');

// Definisi Rute
// GET /api/berita -> Mendapatkan semua berita
router.get('/', getAllBerita);

// GET /api/berita/:id -> Mendapatkan satu berita berdasarkan ID (RUTE BARU)
router.get('/:id', getBeritaById);

// POST /api/berita -> Menambahkan berita baru
router.post('/', upload.single('gambar'), addBerita);

module.exports = router;
