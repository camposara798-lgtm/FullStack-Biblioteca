import {useEffect,useState}from "react";
import {Link}from "react-router-dom";
import {API,pedir}from "../../api";

export default function TablaPrestamos() {
    let [registros,setRegistros]=useState([]);
    let [mensaje,setMensaje]=useState("");
    let [form,setForm]=useState( {fecha_prestamo: "", fecha_devolucion: "", estado: "", usuario_id: "", libro_id: ""});
    let [usuarios,setUsuarios]=useState([]);
    let [libros,setLibros]=useState([]);
    async function cargar() {
        try {
            let datos=await pedir(`${API}/prestamos`);
            setRegistros(datos);
        }
        catch(e) {
            setMensaje(e.message);
        }
    }
    useEffect(()=> {
        cargar();
        pedir(`${API}/usuarios`).then(setUsuarios).catch(e=>setMensaje(e.message));
        pedir(`${API}/libros`).then(setLibros).catch(e=>setMensaje(e.message));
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
            datos.usuario_id=Number(datos.usuario_id);
            datos.libro_id=Number(datos.libro_id);
            let r=await pedir(`${API}/prestamos`, {
                method:"POST",headers: {
                    "Content-Type":"application/json"
                },body:JSON.stringify(datos)
            });
            setMensaje(r.mensaje);
            setForm( {
                fecha_prestamo: "", fecha_devolucion: "", estado: "", usuario_id: "", libro_id: ""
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
            let r=await pedir(`${API}/prestamos/${id}`, {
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
                <h2>Préstamos</h2>
                <form className="formulario" onSubmit= {registrar}>
                    <h3>Registrar</h3>
                    <label>Fecha préstamo<input type="date" value= {form.fecha_prestamo}onChange= {e=>change("fecha_prestamo",e.target.value)}/></label>
                    <label>Fecha devolución<input type="date" value= {form.fecha_devolucion}onChange= {e=>change("fecha_devolucion",e.target.value)}/></label>
                    <label>Estado<input type="text" value= {form.estado}onChange= {e=>change("estado",e.target.value)}/></label>
                    <label>Usuario<select value= {form.usuario_id}onChange= {e=>change("usuario_id",e.target.value)}>
                        <option value="">Seleccione</option> {usuarios.map(x=><option key= {x.id}value= {x.id}>{x.nombre}</option>)}</select>
                    </label>
                    <label>Libro<select value= {form.libro_id}onChange= {e=>change("libro_id",e.target.value)}>
                        <option value="">Seleccione</option> {libros.map(x=><option key= {x.id}value= {x.id}>{x.titulo}</option>)}</select>
                    </label>
                    <button>Guardar</button>
                </form> {mensaje&&<p className="mensaje"> {mensaje}</p>}
                <div className="tabla-contenedor">
                    <table>
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Usuario</th>
                                <th>Libro</th>
                                <th>Fecha prestamo</th>
                                <th>Fecha devolucion</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody> {registros.map(fila=>
                            <tr key= {fila.id}>
                                <td> {fila.id}</td>
                                <td> {fila.usuario}</td>
                                <td> {fila.libro}</td>
                                <td> {fila.fecha_prestamo}</td>
                                <td> {fila.fecha_devolucion}</td>
                                <td> {fila.estado}</td>
                                <td className="acciones"><Link to= {"/prestamos/actualizar/"+fila.id}>Editar</Link>
                                    <button type="button" className="peligro" onClick= {()=>eliminar(fila.id)}>Eliminar</button>
                                </td>
                            </tr>)}
                        </tbody>
                    </table>
                </div>
            </main>;
}