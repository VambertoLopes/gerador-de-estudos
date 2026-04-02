const express = require('express');
const router = express.Router();

const estudoController = require('../controllers/estudoController');

// rota POST principal
router.post('/', estudoController.gerarPlano);

module.exports = router;