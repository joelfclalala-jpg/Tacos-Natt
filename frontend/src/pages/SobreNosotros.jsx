

export function SobreNosotros() {
  return (
    <section id="sobre-nosotros" className="seccion-nosotros">

      <div className="presentacion-nosotros">

        <div className="texto-nosotros">

          <span className="subtitulo-nosotros">
            CONOCE NUESTRA HISTORIA
          </span>

          <h2>Sobre Nosotros</h2>

          <p>
            Somos una taquería mexicana dedicada a preparar
            deliciosos tacos con ingredientes frescos y de
            excelente calidad.
          </p>

          <p>
            Nuestro objetivo es ofrecer a nuestros clientes
            una experiencia llena de sabor, tradición y
            buen servicio. Nos encanta compartir la
            gastronomía mexicana mediante nuestros platillos.
          </p>

          <h3>Nuestra historia</h3>

          <p>
            Nuestra taquería nace del gusto por la comida
            mexicana y de la tradición de disfrutar unos
            buenos tacos en familia y con amigos.
          </p>

          <p>
            Cada platillo representa nuestro compromiso
            con la calidad, la preparación y el sabor
            que caracteriza a la cocina mexicana.
          </p>

        </div>

        <div className="imagen-nosotros">
          <img
            src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1000"
            alt="Platillos de comida mexicana"
            loading="lazy"
          />
        </div>

      </div>

      <div className="valores-nosotros">

        <div className="tarjeta-nosotros">
          <h3>Tradición</h3>
          <p>
            Conservamos el gusto por los sabores
            tradicionales de la gastronomía mexicana.
          </p>
        </div>

        <div className="tarjeta-nosotros">
          <h3>Calidad</h3>
          <p>
            Nos esforzamos por ofrecer productos
            preparados con ingredientes seleccionados.
          </p>
        </div>

        <div className="tarjeta-nosotros">
          <h3>Compromiso</h3>
          <p>
            Trabajamos para brindar una atención
            amable y satisfacer a nuestros clientes.
          </p>
        </div>

      </div>

    </section>
  );
}
