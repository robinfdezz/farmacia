// src/components/ClientesList.js
import React from "react";

export default function ClientesList({ clientes }) {
  return (
    <div>
      <h2>Lista de Clientes</h2>
      <ul>
        {clientes.map((c) => (
          <li key={c.ClienteID}>
            {c.Nombres} {c.Apellidos} - {c.TipoDocumento} {c.Documento} - {c.Telefono} - {c.Direccion}
          </li>
        ))}
      </ul>
    </div>
  );
}
