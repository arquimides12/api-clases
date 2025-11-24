--  CREACIÓN DE LA BASE DE DATOS (SCHEMA)
CREATE SCHEMA IF NOT EXISTS API_CURSOS_ONLINE
    DEFAULT CHARACTER SET utf8mb4
    COLLATE utf8mb4_0900_ai_ci;

USE API_CURSOS_ONLINE;

-- 1. TABLA PROFESOR
CREATE TABLE profesor (
    id INT NOT NULL AUTO_INCREMENT, -- Usamos INT AUTO_INCREMENT para las claves
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    PRIMARY KEY (id)
);

-- 2. TABLA CURSO (Clave foránea a Profesor)
CREATE TABLE curso (
    id INT NOT NULL AUTO_INCREMENT,
    titulo VARCHAR(255) UNIQUE NOT NULL,
    descripcion TEXT,
    duracion_horas INT,
    profesor_id INT NOT NULL, -- FK
    PRIMARY KEY (id),
    FOREIGN KEY (profesor_id) REFERENCES profesor(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

-- 3. TABLA ESTUDIANTE
CREATE TABLE estudiante (
    id INT NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    fecha_inscripcion DATE,
    PRIMARY KEY (id)
);

-- 4. TABLA INTERMEDIA: INSCRIPCION (Muchos a Muchos: Curso y Estudiante)
CREATE TABLE inscripcion (
    curso_id INT NOT NULL,
    estudiante_id INT NOT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (curso_id, estudiante_id), 
    FOREIGN KEY (curso_id) REFERENCES curso(id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (estudiante_id) REFERENCES estudiante(id)
        ON UPDATE CASCADE ON DELETE CASCADE
);