import { useEffect, useState } from "react";
import axios from "axios";

import Card from "../components/Card";
import CardDetalhes from "../components/CardDetalhes";

function Usuarios() {
  // Estado que guarda todos os usuários
  const [usuarios, setUsuarios] = useState([]);

  // Estado do usuário selecionado
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);

  // useEffect executa quando a página carregar
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((resposta) => {
        setUsuarios(resposta.data);
      })
      .catch((erro) => {
        console.log("Erro ao buscar usuários", erro);
      });
  }, []);

  return (
    <div>
      <h1>Lista de Usuários</h1>

      {usuarios.map((usuario) => (
        <Card
          key={usuario.id}
          usuario={usuario}
          aoClicar={setUsuarioSelecionado}
        />
      ))}

      <CardDetalhes usuario={usuarioSelecionado} />
    </div>
  );
}

export default Usuarios;