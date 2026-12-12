

export function ServiciosProductos() {

  const imagenRespaldo =
    'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=800';

  const productos = [
    {
      nombre: "Tacos al pastor",
      descripcion: "Carne de cerdo marinada con especias, piña, cebolla y cilantro.",
      precio: "$18",
      imagen: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=800"
    },
    {
      nombre: "Tacos de bistec",
      descripcion: "Deliciosa carne de res acompañada de cebolla y cilantro.",
      precio: "$20",
      imagen: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800"
    },
    {
      nombre: "Tacos de suadero",
      descripcion: "Suadero preparado con un sabor tradicional mexicano.",
      precio: "$20",
      imagen: "https://images.pexels.com/photos/7613568/pexels-photo-7613568.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      nombre: "Tacos de chorizo",
      descripcion: "Chorizo acompañado de salsa y vegetales frescos.",
      precio: "$18",
      imagen: "https://images.unsplash.com/photo-1551500413-15a0e7f8a3b1?w=800"
    },
    {
      nombre: "Quesadillas",
      descripcion: "Tortilla rellena de queso y preparada al momento.",
      precio: "$25",
      imagen: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800"
    },
    {
      nombre: "Bebidas",
      descripcion: "Refrescos y aguas frescas para acompañar tus tacos.",
      precio: "$20",
      imagen: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800"
    }
  ];

  return (
    <section id="servicios-productos" className="seccion-productos">

      <div className="encabezado-productos">

        <span>NUESTRO MENÚ</span>

        <h2>Nuestros Servicios y Productos</h2>

        <p>
          Disfruta de nuestra variedad de tacos y alimentos
          preparados con ingredientes frescos y de calidad.
        </p>

      </div>

      <div className="tarjetas">

        {productos.map((producto, index) => (

          <article className="tarjeta" key={index}>

            <img
              src={producto.imagen}
              alt={producto.nombre}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = imagenRespaldo;
              }}
            />

            <div className="contenido-tarjeta">

              <h3>{producto.nombre}</h3>

              <p>{producto.descripcion}</p>

              <strong>{producto.precio}</strong>

            </div>

          </article>

        ))}

      </div>

      <div className="servicios-adicionales">

        <h3>Nuestros Servicios</h3>

        <ul>
          <li>Servicio en el establecimiento.</li>
          <li>Pedidos para llevar.</li>
          <li>Atención amable a nuestros clientes.</li>
          <li>Preparación de alimentos al momento.</li>
        </ul>

      </div>

    </section>
  );
}
