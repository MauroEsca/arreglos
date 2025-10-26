const propiedades_alquiler = [
  {
    nombre: "Apartamento en el centro de la ciudad",
    src: "https://www.hogares.cl/wp-content/uploads/2023/08/01_EstarCocina_v.3-BAJA.png",
    descripcion: "Hermoso departamento cerca de tiendas, restaurantes y transporte público.",
    ubicacion: "21 Main Street, Downtown City, CA 90210",
    habitaciones: 2,
    costo: 2200,
    smoke: false,
    pets: false
  },
  {
    nombre: "Apartamento luminoso con vista al mar",
    src: "https://ppartnersgroupstorage.blob.core.windows.net/project-files/PP-7be40bb1dba698658f416e453a7b58bb_1696250946745_open-graph-6png.jpg",
    descripcion: "Apartamento frente a la playa con una vista increíble al océano.",
    ubicacion: "45 Ocean Drive, Malibu, CA 90265",
    habitaciones: 1,
    costo: 1800,
    smoke: true,
    pets: true
  },
  {
    nombre: "Condominio moderno en zona residencial",
    src: "https://i0.wp.com/www.socovesa.cl/blog/web/wp-content/uploads/2023/08/condominio-machali-_1_.webp?resize=1400%2C700&ssl=1",
    descripcion: "Condominio familiar con áreas verdes, seguridad y gimnasio incluido.",
    ubicacion: "123 Green Park, Suburb City, CA 91234",
    habitaciones: 3,
    costo: 2600,
    smoke: false,
    pets: false
  },
  {
    nombre: "Loft artístico en barrio bohemio",
    src: "https://images.unsplash.com/photo-1527030280862-64139fba04ca",
    descripcion: "Espacioso loft con diseño industrial y decoración moderna en el corazón cultural de la ciudad.",
    ubicacion: "99 Art Street, Silverlake, CA 94089",
    habitaciones: 1,
    costo: 1900,
    smoke: true,
    pets: false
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
