
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// =====================================
// CONSULTAR TODOS LOS CLIENTES
// =====================================

router.get("/", (req, res) => {

    const sql = "SELECT * FROM clientes ORDER BY id_cliente DESC";

    conexion.query(sql, (error, resultados) => {

        if (error) {
            console.error(error);
            return res.status(500).json({
                mensaje: "Error al consultar los clientes"
            });
        }

        res.json(resultados);
    });
});


// =====================================
// CONSULTAR UN CLIENTE
// =====================================

router.get("/:id", (req, res) => {

    const { id } = req.params;

    const sql = `
        SELECT * FROM clientes
        WHERE id_cliente = ?
    `;

    conexion.query(sql, [id], (error, resultado) => {

        if (error) {
            console.error(error);
            return res.status(500).json({
                mensaje: "Error al consultar el cliente"
            });
        }

        if (resultado.length === 0) {
            return res.status(404).json({
                mensaje: "Cliente no encontrado"
            });
        }

        res.json(resultado[0]);
    });
});


// =====================================
// REGISTRAR CLIENTE
// =====================================

router.post("/", (req, res) => {

    const {
        nombre,
        telefono,
        correo,
        direccion,
        id_taco
    } = req.body;

    if (!nombre || !telefono || !correo) {
        return res.status(400).json({
            mensaje: "Nombre, teléfono y correo son obligatorios"
        });
    }

    const sql = `
        INSERT INTO clientes
        (nombre, telefono, correo, direccion, id_taco)
        VALUES (?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [
            nombre,
            telefono,
            correo,
            direccion || null,
            id_taco || null
        ],
        (error, resultado) => {

            if (error) {
                console.error(error);
                return res.status(500).json({
                    mensaje: "No se pudo registrar el cliente"
                });
            }

            res.status(201).json({
                mensaje: "Cliente registrado correctamente",
                id_cliente: resultado.insertId
            });
        }
    );
});


// =====================================
// MODIFICAR CLIENTE
// =====================================

router.put("/:id", (req, res) => {

    const { id } = req.params;

    const {
        nombre,
        telefono,
        correo,
        direccion,
        id_taco
    } = req.body;

    if (!nombre || !telefono || !correo) {
        return res.status(400).json({
            mensaje: "Nombre, teléfono y correo son obligatorios"
        });
    }

    const sql = `
        UPDATE clientes
        SET
            nombre = ?,
            telefono = ?,
            correo = ?,
            direccion = ?,
            id_taco = ?
        WHERE id_cliente = ?
    `;

    conexion.query(
        sql,
        [
            nombre,
            telefono,
            correo,
            direccion || null,
            id_taco || null,
            id
        ],
        (error, resultado) => {

            if (error) {
                console.error(error);
                return res.status(500).json({
                    mensaje: "No se pudo actualizar el cliente"
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "Cliente no encontrado"
                });
            }

            res.json({
                mensaje: "Cliente actualizado correctamente"
            });
        }
    );
});


// =====================================
// ELIMINAR CLIENTE
// =====================================

router.delete("/:id", (req, res) => {

    const { id } = req.params;

    const sql = `
        DELETE FROM clientes
        WHERE id_cliente = ?
    `;

    conexion.query(sql, [id], (error, resultado) => {

        if (error) {
            console.error(error);
            return res.status(500).json({
                mensaje: "No se pudo eliminar el cliente"
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Cliente no encontrado"
            });
        }

        res.json({
            mensaje: "Cliente eliminado correctamente"
        });
    });
});


module.exports = router;
