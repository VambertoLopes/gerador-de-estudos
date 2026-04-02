exports.criarPrompt = (nivel) => {
    return `
    Você é um especialista em educação.

    Crie um plano de estudo para um aluno do nível: ${nivel}.

    Regras:
    - informe a carga horária diária
    - dê dicas práticas de estudo
    - seja claro e objetivo
    `;
};