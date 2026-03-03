const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const leerMascotas = () => {
  const data = fs.readFileSync("mascotas.json", "utf8");
  return JSON.parse(data);
};

const guardarMascotas = (mascotas) => {
  fs.writeFileSync("mascotas.json", JSON.stringify(mascotas, null, 2));
};

app.get("/", (req, res) => {
  res.send("Servidor funcionando 🚀");
});

app.get("/mascotas", (req, res) => {
  try {
    const mascotas = leerMascotas();
    res.json(mascotas);
  } catch (error) {
    res.status(500).json({ error: "Error al leer mascotas" });
  }
});

app.get("/mascotas/buscar", (req, res) => {
  const { nombre, rut } = req.query;
  const mascotas = leerMascotas();

  if (nombre) {
    const mascota = mascotas.find(m => m.nombre === nombre);
    if (!mascota) {
      return res.status(404).json({ error: "Mascota no encontrada" });
    }
    return res.json(mascota);
  }

  if (rut) {
    const resultado = mascotas.filter(m => m.rut === rut);
    return res.json(resultado);
  }

  res.status(400).json({ error: "Debe enviar nombre o rut" });
});

app.post("/mascotas", (req, res) => {
  try {
    const { nombre, rut } = req.body;

    if (!nombre || !rut) {
      return res.status(400).json({ error: "Faltan datos" });
    }

    const mascotas = leerMascotas();

    mascotas.push({ nombre, rut });
    guardarMascotas(mascotas);

    res.status(201).json({ mensaje: "Mascota registrada" });

  } catch (error) {
    res.status(500).json({ error: "Error al guardar mascota" });
  }
});

app.delete("/mascotas", (req, res) => {
  const { nombre, rut } = req.query;
  let mascotas = leerMascotas();

  if (nombre) {
    const nuevas = mascotas.filter(m => m.nombre !== nombre);
    if (nuevas.length === mascotas.length) {
      return res.status(404).json({ error: "Mascota no encontrada" });
    }
    guardarMascotas(nuevas);
    return res.json({ mensaje: "Mascota eliminada" });
  }

  if (rut) {
    const nuevas = mascotas.filter(m => m.rut !== rut);
    guardarMascotas(nuevas);
    return res.json({ mensaje: "Mascotas eliminadas por rut" });
  }

  res.status(400).json({ error: "Debe enviar nombre o rut" });
});

app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});