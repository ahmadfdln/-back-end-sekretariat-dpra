const express = require('express');
const router = express.Router();
const agendaController = require('../controllers/agendaController');

// Routes
router.get('/', agendaController.getAgenda);
router.get('/:id', agendaController.getAgendaById);
router.post('/', agendaController.createAgenda);
router.put('/:id', agendaController.updateAgenda);
router.delete('/:id', agendaController.deleteAgenda);

module.exports = router;
