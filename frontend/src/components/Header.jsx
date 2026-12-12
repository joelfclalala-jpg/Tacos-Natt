
export function Header({ cambiarApartado }) {

  const menu = [
    ['inicio', 'Inicio'],
    ['nosotros', 'Sobre nosotros'],
    ['mision', 'Misión y Visión'],
    ['servicios', 'Productos'],
    ['clientes', 'Clientes y Aliados'],
    ['galeria', 'Galería'],
    ['testimonios', 'Testimonios'],
    ['contacto', 'Contacto'],
    ['redes', 'Redes Sociales'],
    ['privacidad', 'Privacidad'],
  ];

  return (
    <header className="encabezado">

      <div className="marca-taqueria">

        <div className="logo-taco">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="47" fill="#FCE8EF" />
            <circle cx="50" cy="50" r="41" fill="#FFFFFF" />

            <path
              d="M19 59 Q23 28 50 24 Q77 28 81 59 L19 59Z"
              fill="#E9A94F"
              stroke="#A76542"
              strokeWidth="3"
            />

            <path
              d="M25 51 Q34 38 40 46 Q49 31 57 45 Q67 35 76 52"
              fill="none"
              stroke="#6F9B55"
              strokeWidth="7"
              strokeLinecap="round"
            />

            <path
              d="M29 48 Q37 40 44 48 M48 43 Q57 36 64 47 M62 48 Q69 41 74 50"
              fill="none"
              stroke="#A84D42"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <circle cx="39" cy="54" r="2.5" fill="#F7E6A1" />
            <circle cx="57" cy="51" r="2.5" fill="#F7E6A1" />
            <circle cx="68" cy="55" r="2.5" fill="#F7E6A1" />

            <path
              d="M17 65 Q50 80 83 65"
              fill="none"
              stroke="#D994B0"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <path
              d="M50 12 L53 18 L60 19 L54 23 L55 30 L50 26 L45 30 L46 23 L40 19 L47 18Z"
              fill="#D994B0"
            />
          </svg>
        </div>

        <div className="texto-marca">
          <h1>TAQUERÍA</h1>
          <p>El auténtico sabor mexicano</p>
        </div>

      </div>

      <nav className="menu">

        {menu.map(([id, texto]) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => {
              e.preventDefault();
              cambiarApartado(id);
            }}
          >
            {texto}
          </a>
        ))}

        <div className="menu-admin">

          <a
            href="#administracion"
            className="boton-admin"
            onClick={(e) => e.preventDefault()}
          >
            Administración ▾
          </a>

          <div className="submenu">

            <a
              href="#tacos"
              onClick={(e) => {
                e.preventDefault();
                cambiarApartado('tacos');
              }}
            >
              Tacos
            </a>

            <a
              href="#adminClientes"
              onClick={(e) => {
                e.preventDefault();
                cambiarApartado('adminClientes');
              }}
            >
              Clientes
            </a>

          </div>

        </div>

      </nav>

    </header>
  );
}
