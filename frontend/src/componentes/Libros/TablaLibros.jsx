import {useEffect,useState}from "react";
import {Link}from "react-router-dom";
import {API,pedir}from "../../api";

export default function TablaLibros() {
    let [registros,setRegistros]=useState([]);
    let [mensaje,setMensaje]=useState("");
    let [form,setForm]=useState( {titulo: "", isbn: "", anio_publicacion: "", cantidad: "", autor_id: "", categoria_id: ""});
    let [autores,setAutores]=useState([]);
    let [categorias,setCategorias]=useState([]);
    async function cargar() {
        try {
            let datos=await pedir(`${API}/libros`);
            setRegistros(datos);
        }
        catch(e) {
            setMensaje(e.message);
        }
    }
    useEffect(()=> {
        cargar();
        pedir(`${API}/autores`).then(setAutores).catch(e=>setMensaje(e.message));
        pedir(`${API}/categorias`).then(setCategorias).catch(e=>setMensaje(e.message));
    },[]);
    function change(campo,valor) {
        setForm( {
            ...form,[campo]:valor
        });
    }
    async function registrar(e) {
        e.preventDefault();
        try {
            let datos= {...form};
            datos.anio_publicacion=datos.anio_publicacion?Number(datos.anio_publicacion):null;
            datos.cantidad=datos.cantidad?Number(datos.cantidad):null;
            datos.autor_id=Number(datos.autor_id);
            datos.categoria_id=Number(datos.categoria_id);
            let r=await pedir(`${API}/libros`, {
                method:"POST",headers: {
                    "Content-Type":"application/json"
                },body:JSON.stringify(datos)
            });
            setMensaje(r.mensaje);
            setForm( {
                titulo: "", isbn: "", anio_publicacion: "", cantidad: "", autor_id: "", categoria_id: ""
            });
            cargar();
        }
        catch(e) {
            setMensaje(e.message);
        }
    }
    async function eliminar(id) {
        if(!window.confirm("¿Desea eliminar este registro?")) return;
        try {
            let r=await pedir(`${API}/libros/${id}`, {
                method:"DELETE"
            });
            setMensaje(r.mensaje);
            cargar();
        }
        catch(e) {
            setMensaje(e.message);
        }
    }
    return <main className="contenedor">
                <h2>Libros</h2>
                <form className="formulario" onSubmit= {registrar}>
                    <h3>Registrar</h3>
                    <label>Título<input type="text" value= {form.titulo}onChange= {e=>change("titulo",e.target.value)}/></label>
                    <label>ISBN<input type="text" value= {form.isbn}onChange= {e=>change("isbn",e.target.value)}/></label>
                    <label>Año de publicación<input type="number" value= {form.anio_publicacion}onChange= {e=>change("anio_publicacion",e.target.value)}/></label>
                    <label>Cantidad<input type="number" value= {form.cantidad}onChange= {e=>change("cantidad",e.target.value)}/></label>
                    <label>Autor<select value= {form.autor_id}onChange= {e=>change("autor_id",e.target.value)}>
                        <option value="">Seleccione</option> {autores.map(x=><option key= {x.id}value= {x.id}> {x.nombre}</option>)}</select>
                    </label>
                    <label>Categoría<select value= {form.categoria_id}onChange= {e=>change("categoria_id",e.target.value)}>
                        <option value="">Seleccione</option> {categorias.map(x=><option key= {x.id}value= {x.id}>{x.nombre}</option>)}</select>
                    </label>
                    <button>Guardar</button></form> {mensaje&&<p className="mensaje"> {mensaje}</p>}
                    <div className="tabla-contenedor">
                    <table>
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Titulo</th>
                                <th>Isbn</th>
                                <th>Anio publicacion</th>
                                <th>Cantidad</th>
                                <th>Autor</th>
                                <th>Categoria</th>
                                <th>Acciones</th>
                                </tr>
                        </thead>
                        <tbody> {
                            registros.map(fila=>
                            <tr key= {fila.id}>
                                <td> {fila.id}</td>
                                <td> {fila.titulo}</td>
                                <td> {fila.isbn}</td>
                                <td> {fila.anio_publicacion}</td>
                                <td> {fila.cantidad}</td><td> {fila.autor}</td>
                                <td> {fila.categoria}</td>
                                <td className="acciones"><Link to= {"/libros/actualizar/"+fila.id}>Editar</Link>
                                <button type="button" className="peligro" onClick= {()=>eliminar(fila.id)}>Eliminar</button></td>
                            </tr>)}
                        </tbody>
                    </table>
                    </div>
            </main>;
}