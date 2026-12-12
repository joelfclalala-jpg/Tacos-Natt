

export function Galeria() {
  const imagenRespaldo =
    'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=1000';

  const videoUrl =
    'https://www.youtube.com/results?search_query=preparacion+de+tacos+mexicanos';

  const imagenes = [
    {
      url: 'https://images.pexels.com/photos/7613568/pexels-photo-7613568.jpeg?auto=compress&cs=tinysrgb&w=1000',
      titulo: 'Tacos de carne',
      descripcion: 'Deliciosos tacos preparados al estilo mexicano.'
    },
    {
      url: 'https://images.pexels.com/photos/4958641/pexels-photo-4958641.jpeg?auto=compress&cs=tinysrgb&w=1000',
      titulo: 'Tacos tradicionales',
      descripcion: 'Una combinación de sabores auténticos.'
    },
    {
      url: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=1000',
      titulo: 'Comida mexicana',
      descripcion: 'Variedad de alimentos e ingredientes.'
    },
    {
      url: 'https://images.pexels.com/photos/1640773/pexels-photo-1640773.jpeg?auto=compress&cs=tinysrgb&w=1000',
      titulo: 'Ingredientes frescos',
      descripcion: 'Productos frescos para preparar nuestros platillos.'
    },
    {
      url: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=1000',
      titulo: 'Tacos mexicanos',
      descripcion: 'El sabor de nuestra gastronomía.'
    },
    {
      url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1000',
      titulo: 'Especialidades',
      descripcion: 'Platillos preparados con dedicación.'
    },
    {
      url: 'https://images.pexels.com/photos/7613568/pexels-photo-7613568.jpeg?auto=compress&cs=tinysrgb&w=1000',
      titulo: 'Tacos al estilo mexicano',
      descripcion: 'Tradición y sabor en cada preparación.'
    },
    {
      url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000',
      titulo: 'Nuestra gastronomía',
      descripcion: 'Una experiencia llena de sabor.'
    },
    {
      url: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=1000',
      titulo: 'Sabores mexicanos',
      descripcion: 'Disfruta de nuestra variedad de platillos.'
    }
  ];

  return (
    <section id="galeria" className="seccion-galeria">

      <div className="encabezado-galeria">
        <span>TRADICIÓN Y SABOR</span>
        <h2>Galería de nuestra taquería</h2>
        <p>
          Descubre nuestros platillos, ingredientes y especialidades.
          Cada fotografía representa el sabor de la gastronomía mexicana.
        </p>
      </div>

      {/* GALERÍA DE IMÁGENES */}
      <div className="galeria">
        {imagenes.map((imagen, index) => (
          <a
            href={imagen.url}
            target="_blank"
            rel="noreferrer"
            className="tarjeta-galeria"
            key={index}
          >
            <img
              src={imagen.url}
              alt={imagen.titulo}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = imagenRespaldo;
              }}
            />

            <div className="informacion-galeria">
              <h3>{imagen.titulo}</h3>
              <p>{imagen.descripcion}</p>
            </div>
          </a>
        ))}
      </div>

      {/* SECCIÓN DEL VIDEO */}
      <div className="seccion-video">
        <div className="encabezado-video">
          <span>CONOCE NUESTROS SABORES</span>
          <h2>Video de nuestra gastronomía</h2>
          <p>
            Descubre cómo se preparan los deliciosos tacos mexicanos.
          </p>
        </div>

        <div className="tarjeta-video">
          <div className="icono-video">▶</div>

          <h3>Preparación de tacos mexicanos</h3>

          <p>
            Conoce más sobre la preparación y tradición
            de nuestros deliciosos tacos.
          </p>

          <a
            href={videoUrl}
            target="_blank"
            rel="noreferrer"
            className="boton-video"
          >
            ▶ Ver video
          </a>
        </div>
      </div>

      {/* SECCIÓN DEL MAPA */}
      <div className="seccion-mapa">
        <div className="encabezado-video">
          <span>ENCUÉNTRANOS</span>
          <h2>Nuestra ubicación</h2>
          <p>
            Consulta nuestra ubicación en el siguiente mapa.
          </p>
        </div>

        <div className="contenedor-mapa">
          <iframe
            src="https://www.google.com/maps?q=CECYTEM%20San%20Felipe%20del%20Progreso&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Mapa de ubicación"
          ></iframe>
        </div>
      </div>

    </section>
  );
}
