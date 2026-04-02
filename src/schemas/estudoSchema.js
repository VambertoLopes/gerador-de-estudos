const { z } = require('zod');

exports.estudoSchema = z.object({
    nivel: z.string().min(3, "Nível obrigatório")
});