// src/services/clientesService.js

//const API_URL = "http://localhost:3001";
const API_URL = process.env.REACT_APP_API_URL;


export const getClientes = async () => {
  const res = await fetch(`${API_URL}/clientes`);
  return res.json();
};

export const getTiposDocumentos = async () => {
  const res = await fetch(`${API_URL}/tiposdocumentos`);
  return res.json();
};

export const createCliente = async (cliente) => {
  const res = await fetch(`${API_URL}/clientes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cliente),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};
