import {useEffect,useState}from "react";
import {Link}from "react-router-dom";
import {API,pedir}from "../../api";
export default function TablaUsuarios() {
    let [registros,setRegistros]=useState([]);
    let [mensaje,setMensaje]=useState("");
    let [form,setForm]=useState( {nombre: "", correo: "", telefono: "", estado: ""});
    async function cargar() {
        try {
            let datos=await pedir(`${API}/usuarios`);
            setRegistros(datos);
        }
        catch(e) {
            setMensaje(e.message);
        }
    }
    useEffect(()=> {cargar()},[])
    function change(campo,valor) {
        setForm( {
            ...form,[campo]:valor
        });
    }
    async function registrar(e) {
        e.preventDefault();
        try {
            let datos= {...form}; 
            let r=await pedir(`${API}/usuarios`, {
                method:"POST",headers: {
                    "Content-Type":"application/json"
                },body:JSON.stringify(datos)
            });
            setMensaje(r.mensaje);
            setForm( {
                nombre: "", correo: "", telefono: "", estado: ""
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
            let r=await pedir(`${API}/usuarios/${id}`, {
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
                <h2>Usuarios</h2>
                <form className="formulario" onSubmit= {registrar}>
                    <h3>Registrar</h3>
                    <label>Nombre<input type="text" value= {form.nombre}onChange= {e=>change("nombre",e.target.value)}/></label>
                    <label>Correo<input type="email" value= {form.correo}onChange= {e=>change("correo",e.target.value)}/></label>
                    <label>Teléfono<input type="text" value= {form.telefono}onChange= {e=>change("telefono",e.target.value)}/></label>
                    <label>Estado<input type="text" value= {form.estado}onChange= {e=>change("estado",e.target.value)}/></label>
                    <button>Guardar</button>
                </form> {mensaje&&<p className="mensaje"> {mensaje}</p>}
                <div className="tabla-contenedor">
                    <table>
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Nombre</th>
                                <th>Correo</th>
                                <th>Telefono</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody> {registros.map(fila=>
                            <tr key= {fila.id}>
                                <td> {fila.id}</td>
                                <td> {fila.nombre}</td>
                                <td> {fila.correo}</td>
                                <td> {fila.telefono}</td>
                                <td> {fila.estado}</td>
                                <td className="acciones"><Link to= {"/usuarios/actualizar/"+fila.id}>Editar</Link>
                                    <button type="button" className="peligro" onClick= {()=>eliminar(fila.id)}>Eliminar</button>
                                </td>
                            </tr>)}
                        </tbody>
                    </table>
                </div>
            </main>;
}