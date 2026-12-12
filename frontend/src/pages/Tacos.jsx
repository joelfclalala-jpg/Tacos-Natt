
import { useEffect, useState } from "react";

function Tacos() {
  const API = `${import.meta.env.VITE_API_URL || "http://localhost:3001"}/tacos`;

  const [tacos, setTacos] = useState([]);
  const [idEditar, setIdEditar] = useState(null);
  const [buscar, setBuscar] = useState("");

  const [formulario, setFormulario] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    categoria: ""
  });

  // CONSULTAR TACOS
  const obtenerTacos = async () => {
    try {
      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("Error al consultar tacos");
      }

      const datos = await respuesta.json();
      setTacos(datos);

    } catch (error) {
      console.error(error);
      alert("No se pudieron cargar los tacos.");
    }
  };

  useEffect(() => {
    obtenerTacos();
  }, []);

  // CAMBIOS DEL FORMULARIO
  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setFormulario({
      nombre: "",
      descripcion: "",
      precio: "",
      categoria: ""
    });

    setIdEditar(null);
  };

  // REGISTRAR Y MODIFICAR
  const guardarTaco = async (e) => {
    e.preventDefault();

    try {
      const url = idEditar
        ? `${API}/${idEditar}`
        : API;

      const respuesta = await fetch(url, {
        method: idEditar ? "PUT" : "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          ...formulario,
          precio: Number(formulario.precio)
        })
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || "Error al guardar taco"
        );
      }

      alert(
        idEditar
          ? "Taco actualizado correctamente"
          : "Taco registrado correctamente"
      );

      limpiarFormulario();
      obtenerTacos();

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // MODIFICAR
  const editarTaco = (taco) => {
    setIdEditar(taco.id_taco);

    setFormulario({
      nombre: taco.nombre || "",
      descripcion: taco.descripcion || "",
      precio: taco.precio ?? "",
      categoria: taco.categoria || ""
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // ELIMINAR
  const eliminarTaco = async (id) => {
    if (!window.confirm("¿Deseas eliminar este taco?")) return;

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || "Error al eliminar"
        );
      }

      alert("Taco eliminado correctamente");

      if (idEditar === id) {
        limpiarFormulario();
      }

      obtenerTacos();

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // BUSCAR ÚNICAMENTE POR ID
  const tacosFiltrados = tacos.filter((taco) => {
    const texto = buscar.trim();

    return String(taco.id_taco).includes(texto);
  });

  // FORMATO DE FECHA
  const mostrarFecha = (fecha) => {
    if (!fecha) return "—";

    const partes = String(fecha).slice(0, 10).split("-");

    return partes.length === 3
      ? `${partes[2]}/${partes[1]}/${partes[0]}`
      : fecha;
  };

  return (
    <section id="tacos" className="admin-tacos">

      {/* ENCABEZADO */}
      <div className="tacos-encabezado">

        <p className="tacos-etiqueta">
          TACOSNATI
        </p>

        <h1>Administración de Tacos</h1>

        <div className="tacos-linea"></div>

        <p>
          Gestiona y administra los productos de nuestra taquería.
        </p>

      </div>

      {/* FORMULARIO */}
      <div className="formulario-tacos">

        <div className="formulario-tacos-titulo">

          <h2>
            {idEditar
              ? "Modificar taco"
              : "Registrar nuevo taco"}
          </h2>

          <p>Completa los siguientes campos.</p>

        </div>

        <form onSubmit={guardarTaco}>

          <table className="campos-tacos">
            <tbody>

              <tr>
                <td>
                  <label htmlFor="nombreTaco">
                    Nombre del taco
                  </label>
                </td>

                <td>
                  <input
                    id="nombreTaco"
                    type="text"
                    name="nombre"
                    value={formulario.nombre}
                    onChange={manejarCambio}
                    placeholder="Ej. Taco al pastor"
                    required
                  />
                </td>
              </tr>

              <tr>
                <td>
                  <label htmlFor="descripcionTaco">
                    Descripción
                  </label>
                </td>

                <td>
                  <textarea
                    id="descripcionTaco"
                    name="descripcion"
                    value={formulario.descripcion}
                    onChange={manejarCambio}
                    placeholder="Ingredientes del taco"
                    required
                  />
                </td>
              </tr>

              <tr>
                <td>
                  <label htmlFor="precioTaco">
                    Precio ($)
                  </label>
                </td>

                <td>
                  <input
                    id="precioTaco"
                    type="number"
                    name="precio"
                    value={formulario.precio}
                    onChange={manejarCambio}
                    placeholder="Ej. 25.00"
                    min="0"
                    step="0.01"
                    required
                  />
                </td>
              </tr>

              <tr>
                <td>
                  <label htmlFor="categoriaTaco">
                    Categoría
                  </label>
                </td>

                <td>
                  <select
                    id="categoriaTaco"
                    name="categoria"
                    value={formulario.categoria}
                    onChange={manejarCambio}
                    required
                  >
                    <option value="">
                      Selecciona una categoría
                    </option>

                    <option value="Pastor">Pastor</option>
                    <option value="Bistec">Bistec</option>
                    <option value="Suadero">Suadero</option>
                    <option value="Carnitas">Carnitas</option>
                    <option value="Pollo">Pollo</option>
                    <option value="Otros">Otros</option>

                  </select>
                </td>
              </tr>

              <tr>
                <td colSpan="2" className="tacos-fila-botones">

                  <button
                    type="submit"
                    className="btn-registrar-taco"
                  >
                    {idEditar
                      ? "Guardar cambios"
                      : "Registrar taco"}
                  </button>

                  {idEditar && (
                    <button
                      type="button"
                      className="btn-cancelar-taco"
                      onClick={limpiarFormulario}
                    >
                      Cancelar
                    </button>
                  )}

                </td>
              </tr>

            </tbody>
          </table>

        </form>

      </div>

      {/* TABLA DE TACOS */}
      <div className="tabla-tacos-card">

        <div className="tabla-tacos-header">

          <div>
            <h2>Productos registrados</h2>

            <p>
              Listado general de tacos disponibles.
            </p>
          </div>

          <span className="tabla-tacos-total">
            Total: {tacosFiltrados.length} tacos
          </span>

        </div>

        {/* BUSCADOR SOLO POR ID */}
        <div className="tabla-tacos-buscador">

          <input
            type="search"
            placeholder="Buscar taco por ID..."
            value={buscar}
            onChange={(e) => setBuscar(e.target.value)}
          />

        </div>

        {/* TABLA */}
        <div className="tabla-tacos-scroll">

          <table className="tabla-tacos">

            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th>Categoría</th>
                <th>Fecha</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>

              {tacosFiltrados.length > 0 ? (

                tacosFiltrados.map((taco) => (

                  <tr key={taco.id_taco}>

                    <td>#{taco.id_taco}</td>

                    <td className="taco-nombre">
                      {taco.nombre}
                    </td>

                    <td>
                      {taco.descripcion}
                    </td>

                    <td className="taco-precio">
                      ${Number(taco.precio).toFixed(2)}
                    </td>

                    <td>
                      <span className="taco-categoria">
                        {taco.categoria}
                      </span>
                    </td>

                    <td>
                      {mostrarFecha(taco.fecha_registro)}
                    </td>

                    <td>

                      <div className="taco-acciones">

                        <button
                          type="button"
                          className="btn-taco-editar"
                          onClick={() => editarTaco(taco)}
                        >
                          Modificar
                        </button>

                        <button
                          type="button"
                          className="btn-taco-eliminar"
                          onClick={() => eliminarTaco(taco.id_taco)}
                        >
                          Eliminar
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="7" className="tabla-tacos-vacia">

                    {buscar
                      ? "No se encontraron tacos con ese ID."
                      : "No hay tacos registrados todavía."}

                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        <div className="tabla-tacos-footer">
          Administración de productos | TACOSNATI
        </div>

      </div>

    </section>
  );
}

export default Tacos;
