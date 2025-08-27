// routes/dewanRoutes.js
const express = require('express');
const {
    getAllDewan,
    createDewan,
    updateDewan,
    deleteDewan
} = require('../controllers/dewanController');

const uploadDewanFoto = require('../middleware/uploadDewanFoto');

const router = express.Router();

router.get('/', getAllDewan);
router.post('/', uploadDewanFoto, createDewan);
router.put('/:id', uploadDewanFoto, updateDewan);
router.delete('/:id', deleteDewan);

module.exports = router;
