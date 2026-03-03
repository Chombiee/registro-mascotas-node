# 🐾 Registro Civil de Mascotas

Sistema desarrollado en Node.js y Express que permite registrar mascotas junto con el RUT de su dueño. La información se almacena en un archivo JSON y se gestiona mediante una API REST.

Incluye un frontend funcional que consume el servicio utilizando Axios.

---

## 🚀 Funcionalidades

### Backend
- GET sin parámetros: Obtiene todas las mascotas.
- GET con parámetro nombre: Busca una mascota por nombre.
- GET con parámetro rut: Obtiene todas las mascotas asociadas a un RUT.
- POST: Registra una nueva mascota.
- DELETE por nombre: Elimina una mascota específica.
- DELETE por rut: Elimina todas las mascotas asociadas a un RUT.

### Frontend
- Registro de mascotas mediante formulario.
- Visualización de todas las mascotas registradas.
- Consumo de API usando Axios.
- Manejo de errores con try/catch y códigos HTTP adecuados.

---

## 🛠 Tecnologías utilizadas

- Node.js
- Express
- Axios
- HTML
- CSS
- JavaScript
- File System (fs)

---

## ▶️ Cómo ejecutar el proyecto

1. Instalar dependencias:

´´´ 
npm install 
´´´


2. Ejecutar el servidor:

´´´ 
npm run start 
´´´

3. Abrir en el navegador:

´´´
http://localhost:3000 
´´´

---

## 📂 Estructura del proyecto

- server.js → Servidor Express
- mascotas.json → Base de datos en formato JSON
- public/ → Frontend (HTML, CSS y JS)

---

