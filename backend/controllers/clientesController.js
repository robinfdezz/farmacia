// controllers/clientesController.js
const sql = require("mssql");
const poolPromise = require("../db"); // luego creamos este helper para la DB

// Obtener todos los clientes
const getClientes = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query(`
    SELECT c.ClienteID, c.Nombres, c.Apellidos, c.Documento, c.Telefono, c.Direccion,
            c.Activo, c.FechaCreacion, c.FechaModificacion,
            td.TipoDocumentoID, td.Nombre AS TipoDocumento
    FROM Clientes c
    INNER JOIN TiposDocumentos td ON c.TipoDocumentoID = td.TipoDocumentoID
    `);
        res.json(result.recordset);
    } catch (err) {
        console.error("Error obteniendo clientes:", err);
        res.status(500).send("Error en la base de datos");
    }
};


// Crear un cliente
const createCliente = async (req, res) => {
    const { Nombres, Apellidos, TipoDocumentoID, Documento, Telefono, Direccion } = req.body;

    if (!Nombres || !Apellidos || !TipoDocumentoID || !Documento) {
        return res.status(400).send("Faltan datos obligatorios");
    }

    try {
        const pool = await poolPromise;
        await pool
            .request()
            .input("Nombres", sql.NVarChar(50), Nombres)
            .input("Apellidos", sql.NVarChar(50), Apellidos)
            .input("TipoDocumentoID", sql.Int, TipoDocumentoID)
            .input("Documento", sql.NVarChar(20), Documento)
            .input("Telefono", sql.NVarChar(20), Telefono || null)
            .input("Direccion", sql.NVarChar(200), Direccion || null)
            .query(`
        INSERT INTO Clientes (Nombres, Apellidos, TipoDocumentoID, Documento, Telefono, Direccion)
        VALUES (@Nombres, @Apellidos, @TipoDocumentoID, @Documento, @Telefono, @Direccion)
    `);

        res.status(201).send("Cliente creado ✅");
    } catch (err) {
        if (err.number === 2627) {
            // Error de clave única (Documento repetido)
            return res.status(400).send("Ya existe un cliente con ese documento");
        }
        console.error("Error creando cliente:", err);
        res.status(500).send("Error en la base de datos");
    }
};


// Actualizar un cliente
const updateCliente = async (req, res) => {
    const { id } = req.params;
    const { Nombres, Apellidos, TipoDocumentoID, Documento, Telefono, Direccion, Activo } = req.body;

    try {
        const pool = await poolPromise;
        await pool
            .request()
            .input("id", sql.Int, id)
            .input("Nombres", sql.NVarChar(50), Nombres)
            .input("Apellidos", sql.NVarChar(50), Apellidos)
            .input("TipoDocumentoID", sql.Int, TipoDocumentoID)
            .input("Documento", sql.NVarChar(20), Documento)
            .input("Telefono", sql.NVarChar(20), Telefono || null)
            .input("Direccion", sql.NVarChar(200), Direccion || null)
            .input("Activo", sql.Bit, Activo ?? 1)
            .query(`
        UPDATE Clientes
        SET Nombres=@Nombres,
            Apellidos=@Apellidos,
            TipoDocumentoID=@TipoDocumentoID,
            Documento=@Documento,
            Telefono=@Telefono,
            Direccion=@Direccion,
            Activo=@Activo,
            FechaModificacion=GETDATE()
        WHERE ClienteID=@id
    `);

        res.send("Cliente actualizado ✅");
    } catch (err) {
        if (err.number === 2627) {
            return res.status(400).send("Ya existe un cliente con ese documento");
        }
        console.error("Error actualizando cliente:", err);
        res.status(500).send("Error en la base de datos");
    }
};

// Eliminar un cliente
const deleteCliente = async (req, res) => {
    const { id } = req.params;
    try {
        const pool = await poolPromise;
        await pool.request().input("id", sql.Int, id).query("DELETE FROM Clientes WHERE ClienteID=@id");
        res.send("Cliente eliminado");
    } catch (err) {
        console.error("Error eliminando cliente:", err);
        res.status(500).send("Error en la base de datos");
    }
};

module.exports = {
    getClientes,
    createCliente,
    updateCliente,
    deleteCliente,
};
