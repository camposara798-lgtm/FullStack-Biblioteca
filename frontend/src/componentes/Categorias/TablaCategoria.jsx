import {useEffect,useState}from "react";
import {Link}from "react-router-dom";
import {API,pedir}from "../../api"

export default function TablaCategorias() {
    let [registros,setRegistros]=useState([]);
    let [mensaje,setMensaje]=useState("");
    let [form,setForm]=useState( {nombre: "", descripcion: ""})
    async function cargar() {
        try {
            let datos=await pedir(`${API}/categorias`);
            setRegistros(datos);
        }
        catch(e) {
            setMensaje(e.message);
        }
    }
    useEffect(()=> {
        cargar();
    },[]);
    function change(campo,valor) {
        setForm( {
            ...form,[campo]:valor
        });
    }
    async function registrar(e) {
        e.preventDefault();
        try {
            let datos= {
                ...form
            }; let r=await pedir(`${API}/categorias`, {
                method:"POST",headers: {
                    "Content-Type":"application/json"
                },body:JSON.stringify(datos)
            });
            setMensaje(r.mensaje);
            setForm( {
                nombre: "", descripcion: ""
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
            let r=await pedir(`${API}/categorias/${id}`, {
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
        <h2>Categorías</h2>
        <form className="formulario" onSubmit= {registrar}>
            <h3>Registrar</h3><label>Nombre<input type="text" value= {form.nombre}onChange= {e=>change("nombre",e.target.value)}/></label>
            <label>Descripción<input type="text" value= {form.descripcion}onChange= {e=>change("descripcion",e.target.value)}/></label>
            <button>Guardar</button></form> {mensaje&&<p className="mensaje"> {mensaje}</p>}
            <div className="tabla-contenedor">
                <table>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Nombre</th>
                            <th>Descripcion</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody> {registros.map(fila=>
                        <tr key= {fila.id}>
                            <td> {fila.id}</td>
                            <td> {fila.nombre}</td>
                            <td> {fila.descripcion}</td>
                            <td className="acciones"><Link to= {"/categorias/actualizar/"+fila.id}>Editar</Link>
                            <button type="button" className="peligro" onClick= {()=>eliminar(fila.id)}>Eliminar</button></td>
                        </tr>)}
                    </tbody>
                </table>
            </div>
        </main>;
}