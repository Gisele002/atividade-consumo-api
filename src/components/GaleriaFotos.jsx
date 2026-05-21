import { useEffect, useState } from "react";
import axios from "axios";

function GaleriaFotos() {
  // Estado das fotos
  const [fotos, setFotos] = useState([]);

  // Estado de carregamento
  const [carregando, setCarregando] = useState(true);

  // Estado de erro
  const [erro, setErro] = useState(false);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/photos?_limit=10")
      .then((resposta) => {
        setFotos(resposta.data);
        setCarregando(false);
      })
      .catch(() => {
        setErro(true);
        setCarregando(false);
      });
  }, []);

  // Mensagem de carregamento
  if (carregando) {
    return <p>Carregando fotos...</p>;
  }

  // Mensagem de erro
  if (erro) {
    return <p>Erro ao carregar fotos.</p>;
  }

  return (
    <div>
      <h1>Galeria de Fotos</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "20px",
        }}
      >
        {fotos.map((foto) => (
          <div
            key={foto.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <img
              src={foto.thumbnailUrl}
              alt={foto.title}
              style={{ width: "100%" }}
            />

            <p>{foto.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GaleriaFotos;