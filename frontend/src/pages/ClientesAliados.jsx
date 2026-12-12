
export function ClientesAliados() {
  return (
    <section id="clientes-aliados">
      <h2>Clientes y Aliados</h2>

      <h3>Nuestros clientes</h3>
      <p>
        Atendemos a familias, estudiantes, trabajadores
        y todas las personas que disfrutan de los
        auténticos tacos mexicanos.
      </p>

      <h3>Nuestros aliados</h3>
      <p>
        Trabajamos con proveedores de carne, verduras,
        tortillas, bebidas y otros ingredientes
        necesarios para preparar nuestros alimentos.
      </p>

      <div className="tarjetas">
        <article className="tarjeta">
          <h3>Clientes</h3>
          <p>Personas que disfrutan nuestros productos.</p>
        </article>

        <article className="tarjeta">
          <h3>Proveedores</h3>
          <p>Personas y negocios que nos proporcionan ingredientes.</p>
        </article>
      </div>
    </section>
  );
}
