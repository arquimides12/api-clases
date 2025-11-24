// route/profesor.js
const express = require('express');
const router = express.Router();
const pool = require("../database/database"); 

// GET /profesor - Obtener todos
router.get("/", async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM profesor");
        res.json(rows);
    } catch (error) {
        console.error("Error al consultar profesores:", error);
        res.status(500).json({ "mensaje": "Error al consultar" });
    }
});

// GET /profesor/:id - Obtener por ID
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query("SELECT * FROM profesor WHERE id = ?", [id]);
        res.json(rows[0]);
    } catch (error) {
        console.error("Error al consultar profesor por ID:", error);
        res.status(500).json({ "mensaje": "Error al consultar por ID" });
    }
});

// POST /profesor - Registrar
router.post("/", async (req, res) => {
    try {
        const { nombre, apellido, email } = req.body;
        const query = "INSERT INTO profesor (nombre, apellido, email) VALUES (?, ?, ?)"; 
        
        const [result] = await pool.query(query, [nombre, apellido, email]);
        
        // Obtenemos el registro recién creado
        const [newProfesor] = await pool.query("SELECT * FROM profesor WHERE id = ?", [result.insertId]);

        res.status(201).json(newProfesor[0]);
    } catch (error) {
        console.error("Error al registrar profesor:", error);
        res.status(500).json({ "mensaje": "Error al registrar" });
    }
});

// PUT /profesor/:id - Actualizar
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, apellido, email } = req.body;
        const query = "UPDATE profesor SET nombre=?, apellido=?, email=? WHERE id=?"; 
        
        await pool.query(query, [nombre, apellido, email, id]);

        const [updatedProfesor] = await pool.query("SELECT * FROM profesor WHERE id = ?", [id]);
        
        res.status(200).json(updatedProfesor[0]);
    } catch (error) {
        console.error("Error al actualizar profesor:", error);
        res.status(500).json({ "mensaje": "Error al actualizar" });
    }
});

// DELETE /profesor/:id - Eliminar
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM profesor WHERE id=?", [id]);
        res.status(200).json({ "mensaje": "Profesor eliminado correctamente" });
    } catch (error) {
        console.error("Error al eliminar profesor:", error);
        res.status(500).json({ "mensaje": "Error al eliminar. Puede haber cursos asociados a este profesor." });
    }
});

module.exports = router;