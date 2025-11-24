const express = require('express');
const router = express.Router();
const pool = require("../database/database"); 

router.get("/", async (req, res) => {
    try {
        const query = `
            SELECT 
                c.id, 
                c.titulo, 
                c.descripcion, 
                c.duracion_horas,
                c.profesor_id,
                CONCAT(p.nombre, ' ', p.apellido) AS nombre_completo_profesor 
            FROM 
                curso c
            INNER JOIN 
                profesor p ON c.profesor_id = p.id
            ORDER BY
                c.titulo ASC;
        `;
        const [rows] = await pool.query(query);
        res.json(rows);
    } catch (error) {
        console.error("Error al consultar cursos:", error);
        res.status(500).json({ "mensaje": "Error al consultar cursos con profesores" });
    }
});

// POST /curso - Registrar
router.post("/", async (req, res) => {
    try {
        const { titulo, descripcion, duracion_horas, profesor_id } = req.body;
        const query = "INSERT INTO curso (titulo, descripcion, duracion_horas, profesor_id) VALUES (?, ?, ?, ?)"; 
        
        const [result] = await pool.query(query, [titulo, descripcion, duracion_horas, profesor_id]);
        
        const [newCurso] = await pool.query("SELECT * FROM curso WHERE id = ?", [result.insertId]);

        res.status(201).json(newCurso[0]);
    } catch (error) {
        console.error("Error al registrar curso:", error);
        res.status(500).json({ "mensaje": "Error al registrar curso. Verifique que el profesor_id sea válido." });
    }
});

module.exports = router;