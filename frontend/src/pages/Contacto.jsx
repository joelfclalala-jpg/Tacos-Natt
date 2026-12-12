
export function Contacto() {
  return (
    <section id="contacto">
      <h2>Contáctanos</h2>

      <p>
        ¿Tienes alguna duda o deseas realizar un pedido?
        Envíanos un mensaje.
      </p>

      <form
        className="formulario"
        action="https://formspree.io/f/xljdbvkv"
        method="POST"
      >
        <label>Nombre completo:</label>
        <input
          type="text"
          name="nombre"
          placeholder="Escribe tu nombre"
          required
        />

        <label>Correo electrónico:</label>
        <input
          type="email"
          name="email"
          placeholder="ejemplo@gmail.com"
          required
        />

        <label>Teléfono:</label>
        <input
          type="tel"
          name="telefono"
          placeholder="Tu número de teléfono"
        />

        <label>Asunto:</label>
        <input
          type="text"
          name="asunto"
          placeholder="Motivo del mensaje"
        />

        <label>Mensaje:</label>
        <textarea
          name="mensaje"
          rows="6"
          placeholder="Escribe tu mensaje"
          required
        />

        <button type="submit">Enviar mensaje</button>
      </form>
    </section>
  );
}
