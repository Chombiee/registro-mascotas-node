const URL = "http://localhost:3000/mascotas";

async function registrar() {
  const nombre = document.getElementById("nombre").value.trim();
  const rut = document.getElementById("rut").value.trim();

  if (!nombre || !rut) {
    alert("Debe completar todos los campos");
    return;
  }

  try {
    await axios.post(URL, { nombre, rut });
    alert("Mascota registrada correctamente");
    verTodas(); // actualiza la lista automáticamente
  } catch (error) {
    alert(error.response?.data?.error || "Error al registrar");
  }
}

async function verTodas() {
  try {
    const res = await axios.get(URL);
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    if (res.data.length === 0) {
      lista.innerHTML = "<li>No hay mascotas registradas</li>";
      return;
    }

    res.data.forEach(m => {
      const li = document.createElement("li");
      li.textContent = `${m.nombre} - ${m.rut}`;
      lista.appendChild(li);
    });

  } catch (error) {
    alert("Error al obtener mascotas");
  }
}