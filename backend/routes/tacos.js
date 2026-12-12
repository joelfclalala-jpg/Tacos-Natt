const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR TODOS LOS TACOS
router.get("/", (req, res) => {
    const sql = "SELECT * FROM tacos ORDER BY id_taco DESC";

    conexion.query(sql, (error, resultados) => {
        if (error) {
            console.error(error);
            return res.status(500).json({
                mensaje: "Error al consultar los tacos"
            });
        }

        res.json(resultados);
    });
});

// CONSULTAR UN TACO
router.get("/:id", (req, res) => {
    const { id } = req.params;

    const sql = "SELECT * FROM tacos WHERE id_taco = ?";

    conexion.query(sql, [id], (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar el taco"
            });
        }

        if (resultado.length === 0) {
            return res.status(404).json({
                mensaje: "Taco no encontrado"
            });
        }

        res.json(resultado[0]);
    });
});

// REGISTRAR TACO
router.post("/", (req, res) => {
    const { nombre, descripcion, precio, categoria } = req.body;

    if (!nombre || !descripcion || !categoria ||
        precio === undefined || precio === null ||
        precio === "" || Number(precio) <= 0 ||
        !Number.isFinite(Number(precio))) {
        return res.status(400).json({
            mensaje: "Completa todos los campos correctamente"
        });
    }

    const sql = `
        INSERT INTO tacos
        (nombre, descripcion, precio, categoria)
        VALUES (?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [nombre, descripcion, Number(precio), categoria],
        (error, resultado) => {
            if (error) {
                console.error(error);
                return res.status(500).json({
                    mensaje: "Error al registrar el taco"
                });
            }

            res.status(201).json({
                mensaje: "Taco registrado correctamente",
                id: resultado.insertId
            });
        }
    );
});

// MODIFICAR TACO
router.put("/:id", (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion, precio, categoria } = req.body;

    if (!nombre || !descripcion || !categoria ||
        precio === undefined || precio === null ||
        precio === "" || Number(precio) <= 0 ||
        !Number.isFinite(Number(precio))) {
        return res.status(400).json({
            mensaje: "Completa todos los campos correctamente"
        });
    }

    const sql = `
        UPDATE tacos
        SET nombre = ?,
            descripcion = ?,
            precio = ?,
            categoria = ?
        WHERE id_taco = ?
    `;

    conexion.query(
        sql,
        [nombre, descripcion, Number(precio), categoria, id],
        (error, resultado) => {
            if (error) {
                console.error(error);
                return res.status(500).json({
                    mensaje: "Error al modificar el taco"
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "Taco no encontrado"
                });
            }

            res.json({
                mensaje: "Taco modificado correctamente"
            });
        }
    );
});

// ELIMINAR TACO
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM tacos WHERE id_taco = ?";

    conexion.query(sql, [id], (error, resultado) => {
        if (error) {
            console.error(error);
            return res.status(500).json({
                mensaje: "Error al eliminar el taco"
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Taco no encontrado"
            });
        }

        res.json({
            mensaje: "Taco eliminado correctamente"
        });
    });
});

module.exports = router;