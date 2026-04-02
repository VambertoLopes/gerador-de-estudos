const { estudoSchema } = require('../schemas/estudoSchema');
const { criarPrompt } = require('../agent/promptBuilder');
const geminiService = require('../services/geminiService');

exports.gerarPlano = async (req, res) => {
    try {
        // validação
        const dados = estudoSchema.parse(req.body);

        const { nivel } = dados;

        // cria prompt
        const prompt = criarPrompt(nivel);

        // chama IA
        const resposta = await geminiService.gerarResposta(prompt);

        res.json({
            sucesso: true,
            resultado: resposta
        });

    } catch (erro) {
        res.status(400).json({
            sucesso: false,
            erro: erro.message
        });
    }
};