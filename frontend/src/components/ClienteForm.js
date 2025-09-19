// src/components/ClienteForm.js
import React, { useState, useEffect } from "react";
import { getTiposDocumentos, createCliente } from "../services/clientesService";

export default function ClienteForm({ onClienteCreado }) {
  const [tiposDocumentos, setTiposDocumentos] = useState([]);
  const [form, setForm] = useState({
    Nombres: "",
    Apellidos: "",
    Documento: "",
    TipoDocumentoID: "",
    Telefono: "",
    Direccion: "",
  });
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const fetchTipos = async () => {
      const data = await getTiposDocumentos();
      setTiposDocumentos(data);
      if (data.length > 0) setForm((prev) => ({ ...prev, TipoDocumentoID: data[0].TipoDocumentoID }));
    };
    fetchTipos();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCliente(form);
      setMensaje("Cliente creado ✅");
      setForm({
        Nombres: "",
        Apellidos: "",
        Documento: "",
        TipoDocumentoID: tiposDocumentos[0]?.TipoDocumentoID || "",
        Telefono: "",
        Direccion: "",
      });
      onClienteCreado(); // actualiza la lista de clientes
    } catch (err) {
      setMensaje("Error: " + err.message);
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Agregar nuevo cliente</h2>
      <form onSubmit={handleSubmit}>
        <input name="Nombres" value={form.Nombres} onChange={handleChange} placeholder="Nombres" required />
        <input name="Apellidos" value={form.Apellidos} onChange={handleChange} placeholder="Apellidos" required />
        <select name="TipoDocumentoID" value={form.TipoDocumentoID} onChange={handleChange} required>
          {tiposDocumentos.map((td) => (
            <option key={td.TipoDocumentoID} value={td.TipoDocumentoID}>
              {td.Nombre}
            </option>
          ))}
        </select>
        <input name="Documento" value={form.Documento} onChange={handleChange} placeholder="Documento" required />
        <input name="Telefono" value={form.Telefono} onChange={handleChange} placeholder="Teléfono" />
        <input name="Direccion" value={form.Direccion} onChange={handleChange} placeholder="Dirección" />
        <button type="submit">Crear cliente</button>
      </form>
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
}
