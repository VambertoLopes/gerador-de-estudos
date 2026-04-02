const express = require('express');
const router = express.Router();

const estudoRoutes = require('./estudoRoutes');

router.use('/estudo', estudoRoutes);

// rota de teste
router.get('/teste', (req, res) => {
    res.json({ mensagem: "API funcionando 🚀" });
});

module.exports = router;