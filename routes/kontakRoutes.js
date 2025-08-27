const express = require('express');
const router = express.Router();
const {
  createPesanKontak,
  getPesanKontak,
  getUnreadPesanCount,
  markPesanAsRead,
} = require('../controllers/kontakController');

router.post('/kontak', createPesanKontak);              
router.get('/kontak', getPesanKontak);                  // Ambil semua pesan
router.get('/pesan/unread-count', getUnreadPesanCount); // Hitung pesan belum dibaca
router.put('/pesan/:id/read', markPesanAsRead);         // Tandai pesan sudah dibaca

module.exports = router;
