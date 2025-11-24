// route/estudiante.js
const express = require('express');
const router = express.Router();
const pool = require("../database/database"); 

// GET /estudiante - Obtener todos
router.get("/", async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM estudiante");
        res.json(rows);
    } catch (error) {
        console.error("Error al consultar estudiantes:", error);
        res.status(500).json({ "mensaje": "Error al consultar" });
    }
});

// GET /estudiante/:id - Obtener por ID
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query("SELECT * FROM estudiante WHERE id = ?", [id]);
        res.json(rows[0]);
    } catch (error) {
        console.error("Error al consultar estudiante por ID:", error);
        res.status(500).json({ "mensaje": "Error al consultar por ID" });
    }
});

// POST /estudiante - Registrar
router.post("/", async (req, res) => {
    try {
        const { nombre, apellido, email, fecha_inscripcion } = req.body;
        const query = "INSERT INTO estudiante (nombre, apellido, email, fecha_inscripcion) VALUES (?, ?, ?, ?)"; 
        
        const [result] = await pool.query(query, [nombre, apellido, email, fecha_inscripcion]);
        
        const [newEstudiante] = await pool.query("SELECT * FROM estudiante WHERE id = ?", [result.insertId]);

        res.status(201).json(newEstudiante[0]);
    } catch (error) {
        console.error("Error al registrar estudiante:", error);
        res.status(500).json({ "mensaje": "Error al registrar" });
    }
});

// PUT /estudiante/:id - Actualizar
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, apellido, email, fecha_inscripcion } = req.body;
        const query = "UPDATE estudiante SET nombre=?, apellido=?, email=?, fecha_inscripcion=? WHERE id=?"; 
        
        await pool.query(query, [nombre, apellido, email, fecha_inscripcion, id]);

        const [updatedEstudiante] = await pool.query("SELECT * FROM estudiante WHERE id = ?", [id]);
        
        res.status(200).json(updatedEstudiante[0]);
    } catch (error) {
        console.error("Error al actualizar estudiante:", error);
        res.status(500).json({ "mensaje": "Error al actualizar" });
    }
});

// DELETE /estudiante/:id - Eliminar
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM estudiante WHERE id=?", [id]);
        res.status(200).json({ "mensaje": "Estudiante eliminado correctamente" });
    } catch (error) {
        console.error("Error al eliminar estudiante:", error);
        res.status(500).json({ "mensaje": "Error al eliminar" });
    }
});

module.exports = router;