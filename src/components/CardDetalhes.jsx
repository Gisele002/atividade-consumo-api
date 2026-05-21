function CardDetalhes({ usuario }) {
  if (!usuario) {
    return <p>Selecione um usuário</p>;
  }

  return (
    <div
      style={{
        border: "1px solid black",
        padding: "15px",
        marginTop: "20px",
        borderRadius: "8px",
      }}
    >
      <h2>{usuario.name}</h2>

      <p>
        <strong>Email:</strong> {usuario.email}
      </p>

      <p>
        <strong>Telefone:</strong> {usuario.phone}
      </p>

      <p>
        <strong>Site:</strong> {usuario.website}
      </p>

      <p>
        <strong>Empresa:</strong> {usuario.company.name}
      </p>

      <p>
        <strong>Cidade:</strong> {usuario.address.city}
      </p>
    </div>
  );
}

export default CardDetalhes;