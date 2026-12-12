
import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

import { Inicio } from './pages/Inicio';
import { SobreNosotros } from './pages/SobreNosotros';
import { MisionVision } from './pages/MisionVision';
import { ServiciosProductos } from './pages/ServiciosProductos';
import { ClientesAliados } from './pages/ClientesAliados';
import { Galeria } from './pages/Galeria';
import { Testimonios } from './pages/Testimonios';
import { Contacto } from './pages/Contacto';
import { RedesSociales } from './pages/RedesSociales';
import { AvisoPrivacidad } from './pages/AvisoPrivacidad';

// Importaciones de administración
import Tacos from './pages/Tacos';
import Clientes from './pages/Clientes';

import './App.css';

function App() {

  const [apartadoActivo, setApartadoActivo] = useState('inicio');

  const mostrarApartado = () => {

    switch (apartadoActivo) {

      case 'inicio':
        return <Inicio />;

      case 'nosotros':
        return <SobreNosotros />;

      case 'mision':
        return <MisionVision />;

      case 'servicios':
        return <ServiciosProductos />;

      case 'clientes':
        return <ClientesAliados />;

      case 'galeria':
        return <Galeria />;

      case 'testimonios':
        return <Testimonios />;

      case 'contacto':
        return <Contacto />;

      case 'redes':
        return <RedesSociales />;

      case 'privacidad':
        return <AvisoPrivacidad />;

      // APARTADOS DE ADMINISTRACIÓN

      case 'tacos':
        return <Tacos />;

      case 'adminClientes':
        return <Clientes />;

      case 'fabricantes':
        return <h2>Administración de fabricantes</h2>;

      case 'articulos':
        return <h2>Administración de artículos</h2>;

      default:
        return <Inicio />;
    }
  };

  return (

    <div className="aplicacion">

      <Header cambiarApartado={setApartadoActivo} />

      <main className="contenido-principal">

        {mostrarApartado()}

      </main>

      <Footer />

    </div>

  );
}

export default App;
