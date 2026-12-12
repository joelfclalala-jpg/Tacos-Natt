
export function Testimonios() {
  return (
    <section id="testimonios">
      <h2>Opiniones de nuestros clientes</h2>

      <p>
        Para nosotros es importante conocer la opinión
        de nuestros clientes y mejorar cada día.
      </p>

      <div className="tarjetas">
        <article className="tarjeta">
          <h3>★★★★★</h3>
          <p>
            "Los tacos están muy ricos y tienen
            excelente sabor."
          </p>
          <strong>Cliente 1</strong>
        </article>

        <article className="tarjeta">
          <h3>★★★★★</h3>
          <p>
            "Me gusta mucho la atención y la calidad
            de los alimentos."
          </p>
          <strong>Cliente 2</strong>
        </article>

        <article className="tarjeta">
          <h3>★★★★★</h3>
          <p>
            "Un excelente lugar para disfrutar
            unos buenos tacos."
          </p>
          <strong>Cliente 3</strong>
        </article>
      </div>

      <p className="nota">
        Opiniones de ejemplo para presentar el diseño.
      </p>
    </section>
  );
}
