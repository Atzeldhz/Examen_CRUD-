function guardarConsola() {
  const nombreCompleto = document.getElementById('nombreCompleto').value;
  const edad = document.getElementById('edad').value;
  const cursoGrado = document.getElementById('cursoGrado').value;
  const seccion = document.getElementById('seccion').value;
  const correo = document.getElementById('correo').value;
  const promedio = document.getElementById('promedio').value;

  if (!nombreCompleto || !edad || !cursoGrado || !seccion || !correo || !promedio) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  db.collection("alumnos").add({
    nombreCompleto,
    edad,
    cursoGrado,
    seccion,
    correo,
    promedio
  })
  .then(() => {
    alert("Alumno registrado correctamente.");
    limpiarCampos();
    mostrarDatos();
  })
  .catch(error => {
    console.error("Error al guardar: ", error);
  });
}

function eliminarAlumno(id) {
  const confirmar = confirm("¿Estás seguro de eliminar este alumno?");
  if (confirmar) {
    db.collection("alumnos").doc(id).delete()
      .then(() => {
        alert("Alumno eliminado.");
        mostrarDatos(); 
      })
      .catch(error => {
        console.error("Error al eliminar: ", error);
      });
  }
}

function mostrarDatos() {
  const tabla = document.getElementById("YecWk8jE08K24vqATMqH");
  tabla.innerHTML = "";

  db.collection("alumnos").get()
    .then(snapshot => {
      snapshot.forEach(doc => {
        const data = doc.data();
        const fila = `
          <tr>
            <td>${data.nombreCompleto}</td>
            <td>${data.edad}</td>
            <td>${data.cursoGrado}</td>
            <td>${data.seccion}</td>
            <td>${data.correo}</td>
            <td>${data.promedio}</td>
            <td>
              <button onclick="eliminarAlumno('${doc.id}')">
                <i class="fas fa-trash"></i>
              </button>
            </td>
          </tr>
        `;
        tabla.innerHTML += fila;
      });
    })
    .catch(error => {
      console.error("Error al mostrar los datos: ", error);
    });
}


function limpiarCampos() {
  document.getElementById('nombreCompleto').value = '';
  document.getElementById('edad').value = '';
  document.getElementById('cursoGrado').value = '';
  document.getElementById('seccion').value = '';
  document.getElementById('correo').value = '';
  document.getElementById('promedio').value = '';
}

window.onload = mostrarDatos;
