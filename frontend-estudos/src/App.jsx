import { useState } from "react";
import ReactMarkdown from "react-markdown";

function App() {
  const [nivel, setNivel] = useState("");
  const [resultado, setResultado] = useState("");
  const [loading, setLoading] = useState(false);

  const gerarPlano = async () => {
    if (!nivel) {
      alert("Selecione um nível primeiro!");
      return;
    }

    setLoading(true);
    setResultado("");

    try {
      const response = await fetch("http://localhost:3000/estudo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nivel }),
      });

      const data = await response.json();
      setResultado(data.resultado);
    } catch (error) {
      setResultado("Erro ao gerar plano");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>📚 Gerador de Plano de Estudos</h1>

      <select
        value={nivel}
        onChange={(e) => setNivel(e.target.value)}
      >
        <option value="">Selecione o nível</option>
        <option value="fundamental">Fundamental</option>
        <option value="medio">Médio</option>
        <option value="faculdade">Faculdade</option>
        <option value="tecnico">Técnico</option>
      </select>

      <br /><br />

      <button onClick={gerarPlano}>
        Gerar Plano
      </button>

      <br /><br />

      {loading && <p>Gerando resposta...</p>}

      {resultado && (
        <div>
          <h3>Resultado:</h3>

          <div
            style={{
              textAlign: "left",
              maxWidth: "800px",
              margin: "0 auto",
              lineHeight: "1.6"
            }}
          >
            <ReactMarkdown>{resultado}</ReactMarkdown>
          </div>

        </div>
      )}
    </div>
  );
}

export default App;
