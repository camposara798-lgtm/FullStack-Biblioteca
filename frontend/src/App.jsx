import {NavLink,Navigate,Route,Routes} from "react-router-dom";

import TablaUsuarios from "./componentes/usuarios/TablaUsuarios";
import ActualizarUsuario from "./componentes/usuarios/ActualizarUsuarios";
import TablaAutores from "./componentes/autores/TablaAutores";
import ActualizarAutor from "./componentes/autores/ActualizarAutor";
import TablaCategorias from "./componentes/Categorias/TablaCategoria";
import ActualizarCategoria from "./componentes/Categorias/ActualizarCategoria";
import TablaLibros from "./componentes/Libros/TablaLibros";
import ActualizarLibro from "./componentes/Libros/ActualizarLibros";
import TablaPrestamos from "./componentes/prestamos/TablaPrestamos";
import ActualizarPrestamo from "./componentes/prestamos/ActualizarPrestamos";

export default function App() {
    return <>
    <header className="encabezado">
      <h1>Sistema de Gestión de Biblioteca</h1>
      <nav>
        <NavLink to="/usuarios">Usuarios</NavLink>
        <NavLink to="/autores">Autores</NavLink>
        <NavLink to="/categorias">Categorías</NavLink>
        <NavLink to="/libros">Libros</NavLink>
        <NavLink to="/prestamos">Préstamos</NavLink>
      </nav>
    </header>
    <Routes><Route path="/" element= {<Navigate to="/usuarios"/>}/>
    <Route path="/usuarios" element= {<TablaUsuarios/>}/>
    <Route path="/usuarios/actualizar/:id" element= {<ActualizarUsuario/>}/>
    <Route path="/autores" element= {<TablaAutores/>}/>
    <Route path="/autores/actualizar/:id" element= {<ActualizarAutor/>}/>
    <Route path="/categorias" element= {<TablaCategorias/>}/>
    <Route path="/categorias/actualizar/:id" element= {<ActualizarCategoria/>}/>
    <Route path="/libros" element= {<TablaLibros/>}/>
    <Route path="/libros/actualizar/:id" element= {<ActualizarLibro/>}/>
    <Route path="/prestamos" element= {<TablaPrestamos/>}/>
    <Route path="/prestamos/actualizar/:id" element= {<ActualizarPrestamo/>}/>
    </Routes></>
}