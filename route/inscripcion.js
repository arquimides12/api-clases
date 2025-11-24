// route/inscripcion.js
const express = require('express');
const router = express.Router();
const pool = require("../database/database"); 

// POST /inscripcion - Inscribir a un estudiante en un curso (Crear la relación Muchos a Muchos)
router.post("/", async (req, res) => {
    try {
        const { curso_id, estudiante_id } = req.body;
        
        // Consulta para verificar duplicados
        const [existing] = await pool.query(
            "SELECT * FROM inscripcion WHERE curso_id = ? AND estudiante_id = ?",
            [curso_id, estudiante_id]
        );

        if (existing.length > 0) {
             return res.status(409).json({ "mensaje": "El estudiante ya está inscrito en este curso." });
        }
        
        const query = "INSERT INTO inscripcion (curso_id, estudiante_id) VALUES (?, ?)"; 
        
        await pool.query(query, [curso_id, estudiante_id]);
        
        res.status(201).json({ "mensaje": "Inscripción creada correctamente" });
        
    } catch (error) {
        // Captura errores de FK si los IDs no existen
        console.error("Error al crear inscripción:", error);
        res.status(500).json({ "mensaje": "Error al inscribir. Verifique que los IDs de curso y estudiante sean válidos." });
    }
});

// GET /inscripcion/estudiante/:id - Obtener todos los cursos de un estudiante (Consulta Avanzada - JOIN)
router.get("/estudiante/:id", async (req, res) => {
    try {
        const { id: estudianteId } = req.params;
        const query = `
            SELECT 
                c.id AS curso_id, 
                c.titulo, 
                c.duracion_horas,
                i.fecha_registro
            FROM 
                inscripcion i
            INNER JOIN 
                curso c ON i.curso_id = c.id
            WHERE 
                i.estudiante_id = ?
            ORDER BY
                i.fecha_registro DESC;
        `;
        const [rows] = await pool.query(query, [estudianteId]);
        res.json({ estudiante_id: estudianteId, cursos_inscritos: rows });
    } catch (error) {
        console.error("Error al obtener cursos del estudiante:", error);
        res.status(500).json({ "mensaje": "Error al consultar cursos inscritos" });
    }
});


module.exports = router;