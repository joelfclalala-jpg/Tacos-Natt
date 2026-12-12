
import { useState, useEffect } from "react";

function Clientes() {
  const API = `${import.meta.env.VITE_API_URL || "http://localhost:3001"}/clientes`;
  const API_TACOS = `${import.meta.env.VITE_API_URL || "http://localhost:3001"}/tacos`;

  const [clientes, setClientes] = useState([]);
  const [tacos, setTacos] = useState([]);
  const [idEditar, setIdEditar] = useState(null);
  const [buscar, setBuscar] = useState("");

  const [formulario, setFormulario] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    direccion: "",
    id_taco: ""
  });

  // CONSULTAR CLIENTES
  const obtenerClientes = async () => {
    try {
      const respuesta = await fetch(API);
      if (!respuesta.ok) throw new Error("Error al consultar clientes");

      const datos = await respuesta.json();
      setClientes(datos);

    } catch (error) {
      console.error(error);
      alert("No se pudieron consultar los clientes.");
    }
  };

  // CONSULTAR TACOS
  const obtenerTacos = async () => {
    try {
      const respuesta = await fetch(API_TACOS);
      if (!respuesta.ok) throw new Error("Error al consultar tacos");

      const datos = await respuesta.json();
      setTacos(datos);

    } catch (error) {
      console.error(error);
      alert("No se pudieron cargar los tacos.");
    }
  };

  useEffect(() => {
    obtenerClientes();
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
      telefono: "",
      correo: "",
      direccion: "",
      id_taco: ""
    });

    setIdEditar(null);
  };

  // REGISTRAR O MODIFICAR
  const guardarCliente = async (e) => {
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
          id_taco: formulario.id_taco
            ? Number(formulario.id_taco)
            : null
        })
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.mensaje || "Error al guardar cliente");
      }

      alert(
        idEditar
          ? "Cliente actualizado correctamente"
          : "Cliente registrado correctamente"
      );

      limpiarFormulario();
      obtenerClientes();

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // MODIFICAR
  const editarCliente = (cliente) => {
    setIdEditar(cliente.id_cliente);

    setFormulario({
      nombre: cliente.nombre || "",
      telefono: cliente.telefono || "",
      correo: cliente.correo || "",
      direccion: cliente.direccion || "",
      id_taco: cliente.id_taco ?? ""
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // ELIMINAR
  const eliminarCliente = async (id) => {
    if (!window.confirm("¿Deseas eliminar este cliente?")) return;

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.mensaje || "Error al eliminar cliente");
      }

      alert("Cliente eliminado correctamente");

      if (idEditar === id) limpiarFormulario();

      obtenerClientes();

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // BUSCAR ÚNICAMENTE POR ID
  const clientesFiltrados = clientes.filter((cliente) => {
    const texto = buscar.trim();

    return String(cliente.id_cliente).includes(texto);
  });

  // FORMATO DE FECHA
  const mostrarFecha = (fecha) => {
    if (!fecha) return "—";

    const partes = String(fecha).slice(0, 10).split("-");

    return partes.length === 3
      ? `${partes[2]}/${partes[1]}/${partes[0]}`
      : fecha;
  };

  // NOMBRE DEL TACO
  const obtenerNombreTaco = (id) => {
    if (!id) return "Sin taco asignado";

    const taco = tacos.find(
      (item) => Number(item.id_taco) === Number(id)
    );

    return taco ? taco.nombre : `Taco #${id}`;
  };

  return (
    <section id="clientes" className="admin-clientes">

      {/* ENCABEZADO */}
      <div className="clientes-encabezado">
        <p className="clientes-etiqueta">TACOSNATI</p>

        <h1>Administración de Clientes</h1>

        <div className="clientes-linea"></div>

        <p>
          Registra y administra los clientes de nuestra taquería.
        </p>
      </div>

      {/* FORMULARIO */}
      <div className="formulario-clientes">

        <div className="formulario-clientes-titulo">
          <h2>
            {idEditar
              ? "Modificar información del cliente"
              : "Registrar nuevo cliente"}
          </h2>

          <p>Completa los siguientes campos.</p>
        </div>

        <form onSubmit={guardarCliente}>

          <table className="campos-clientes">
            <tbody>

              <tr>
                <td>
                  <label htmlFor="nombreCliente">
                    Nombre completo
                  </label>
                </td>

                <td>
                  <input
                    id="nombreCliente"
                    type="text"
                    name="nombre"
                    value={formulario.nombre}
                    onChange={manejarCambio}
                    placeholder="Nombre del cliente"
                    required
                  />
                </td>
              </tr>

              <tr>
                <td>
                  <label htmlFor="telefonoCliente">
                    Teléfono
                  </label>
                </td>

                <td>
                  <input
                    id="telefonoCliente"
                    type="tel"
                    name="telefono"
                    value={formulario.telefono}
                    onChange={manejarCambio}
                    placeholder="Número telefónico"
                    required
                  />
                </td>
              </tr>

              <tr>
                <td>
                  <label htmlFor="correoCliente">
                    Correo electrónico
                  </label>
                </td>

                <td>
                  <input
                    id="correoCliente"
                    type="email"
                    name="correo"
                    value={formulario.correo}
                    onChange={manejarCambio}
                    placeholder="ejemplo@correo.com"
                    required
                  />
                </td>
              </tr>

              <tr>
                <td>
                  <label htmlFor="direccionCliente">
                    Dirección
                  </label>
                </td>

                <td>
                  <textarea
                    id="direccionCliente"
                    name="direccion"
                    value={formulario.direccion}
                    onChange={manejarCambio}
                    placeholder="Dirección del cliente"
                  />
                </td>
              </tr>

              <tr>
                <td>
                  <label htmlFor="tacoCliente">
                    Taco relacionado
                  </label>
                </td>

                <td>
                  <select
                    id="tacoCliente"
                    name="id_taco"
                    value={formulario.id_taco}
                    onChange={manejarCambio}
                  >
                    <option value="">Sin taco asignado</option>

                    {tacos.map((taco) => (
                      <option
                        key={taco.id_taco}
                        value={taco.id_taco}
                      >
                        {taco.nombre}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>

              <tr>
                <td colSpan="2" className="clientes-fila-botones">

                  <button
                    type="submit"
                    className="btn-registrar-cliente"
                  >
                    {idEditar
                      ? "Guardar cambios"
                      : "Registrar cliente"}
                  </button>

                  {idEditar && (
                    <button
                      type="button"
                      onClick={limpiarFormulario}
                      className="btn-cancelar-cliente"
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

      {/* TABLA DE CLIENTES */}
      <div className="tabla-clientes-card">

        <div className="tabla-clientes-header">

          <div>
            <h2>Clientes registrados</h2>

            <p>
              Listado general de clientes de TACOSNATI.
            </p>
          </div>

          <span className="tabla-clientes-total">
            Total: {clientesFiltrados.length} clientes
          </span>

        </div>

        {/* BUSCADOR SOLO POR ID */}
        <div className="tabla-clientes-buscador">
          <input
            type="search"
            placeholder="Buscar cliente por ID..."
            value={buscar}
            onChange={(e) => setBuscar(e.target.value)}
          />
        </div>

        {/* TABLA */}
        <div className="tabla-clientes-scroll">

          <table className="tabla-clientes">

            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Teléfono</th>
                <th>Correo</th>
                <th>Dirección</th>
                <th>Taco</th>
                <th>Fecha de registro</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>

              {clientesFiltrados.length > 0 ? (

                clientesFiltrados.map((cliente) => (

                  <tr key={cliente.id_cliente}>

                    <td>#{cliente.id_cliente}</td>

                    <td className="cliente-nombre">
                      {cliente.nombre}
                    </td>

                    <td>{cliente.telefono || "—"}</td>

                    <td>{cliente.correo || "—"}</td>

                    <td>{cliente.direccion || "—"}</td>

                    <td>
                      <span className="cliente-taco">
                        {obtenerNombreTaco(cliente.id_taco)}
                      </span>
                    </td>

                    <td>
                      {mostrarFecha(cliente.fecha_registro)}
                    </td>

                    <td>
                      <div className="cliente-acciones">

                        <button
                          type="button"
                          className="btn-cliente-editar"
                          onClick={() => editarCliente(cliente)}
                        >
                          Modificar
                        </button>

                        <button
                          type="button"
                          className="btn-cliente-eliminar"
                          onClick={() =>
                            eliminarCliente(cliente.id_cliente)
                          }
                        >
                          Eliminar
                        </button>

                      </div>
                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="8" className="tabla-clientes-vacia">
                    {buscar
                      ? "No se encontraron clientes con ese ID."
                      : "No hay clientes registrados todavía."}
                  </td>
                </tr>

              )}

            </tbody>
          </table>
        </div>

        <div className="tabla-clientes-footer">
          Administración de clientes | TACOSNATI
        </div>

      </div>

    </section>
  );
}

export default Clientes;
