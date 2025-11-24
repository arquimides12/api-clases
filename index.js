const express = require('express');
const app = express();
require('dotenv').config();
app.use(express.json());

const profesorRoutes = require('./route/profesor');
const cursoRoutes = require('./route/curso');
const estudianteRoutes = require('./route/estudiante');
const port = 3000;
// Definir las rutas base
app.use("/profesor", profesorRoutes);
app.use("/curso", cursoRoutes);
app.use("/estudiante", estudianteRoutes);
// app.use("/inscripcion", inscripcionRoutes); // Opcional, si se usa una ruta separada

app.get("/", (req, res) => {
    res.json({ message: "API de Clases Online funcionando" });
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`El servidor esta corriendo en el puerto ${port}`);
});