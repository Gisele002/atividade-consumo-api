function Card({ usuario, aoClicar }) {
  return (
    <div
      onClick={() => aoClicar(usuario)}
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px",
        cursor: "pointer",
        borderRadius: "8px",
      }}
    >
      <h3>{usuario.name}</h3>
    </div>
  );
}

export default Card;