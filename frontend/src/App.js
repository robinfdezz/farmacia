import { useEffect, useState } from "react";
import ClientesList from "./components/ClientesList";
import ClienteForm from "./components/ClienteForm";
import { getClientes } from "./services/clientesService";

function App() {
  const [clientes, setClientes] = useState([]);

  const fetchClientes = async () => {
    const data = await getClientes();
    setClientes(data);
  };

  useEffect(() => {
    fetchClientes();
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Gestión de Clientes</h1>
      <ClienteForm onClienteCreado={fetchClientes} />
      <ClientesList clientes={clientes} />
    </div>
  );
}

export default App;
