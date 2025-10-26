const propiedades_venta = [
  {
    nombre: "Casa familiar con jardín",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    descripcion: "Hermosa casa con amplio patio y áreas verdes.",
    ubicacion: "123 Main Street, Springfield, CA 90210",
    habitaciones: 4,
    costo: 350000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Departamento moderno en el centro",
    src: "https://images.unsplash.com/photo-1599423300746-b62533397364",
    descripcion: "Departamento con vista panorámica y acceso a metro.",
    ubicacion: "500 Market Ave, Downtown, CA 94103",
    habitaciones: 2,
    costo: 290000,
    smoke: false,
    pets: false
  },
  {
    nombre: "Cabaña de montaña",
    src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    descripcion: "Ideal para descanso con chimenea y entorno natural.",
    ubicacion: "Mountain View, Aspen, CO 81611",
    habitaciones: 3,
    costo: 420000,
    smoke: true,
    pets: true
  },
  {
    nombre: "Penthouse con terraza privada",
    src: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
    descripcion: "Exclusivo penthouse con vista al mar y piscina.",
    ubicacion: "789 Ocean Blvd, Miami, FL 33139",
    habitaciones: 3,
    costo: 850000,
    smoke: false,
    pets: true
  }
];

function renderizarPropiedades(propiedades, idContenedor) {
  const contenedor = document.getElementById(idContenedor);
  contenedor.innerHTML = "";

  for (let propiedad of propiedades) {
    const permiteFumar = propiedad.smoke
      ? `<p class='verde'>✅ Permitido fumar</p>`
      : `<p class='rojo'>🚭 No se permite fumar</p>`;
    const permiteMascotas = propiedad.pets
      ? `<p class='verde'>🐾 Mascotas permitidas</p>`
      : `<p class='rojo'>🚫 No se permiten mascotas</p>`;

    contenedor.innerHTML += `
      <div class='card'>
        <img src='${propiedad.src}' alt='${propiedad.nombre}'>
        <h3>${propiedad.nombre}</h3>
        <p>${propiedad.descripcion}</p>
        <p><b>Ubicación:</b> ${propiedad.ubicacion}</p>
        <p><b>Habitaciones:</b> ${propiedad.habitaciones}</p>
        <p><b>Precio:</b> $${propiedad.costo.toLocaleString()}</p>
        ${permiteFumar}
        ${permiteMascotas}
      </div>`;
  }
}
