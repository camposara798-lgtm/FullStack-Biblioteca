import {useEffect,useState}from "react";
import {useNavigate,useParams}from "react-router-dom";
import {API,pedir}from "../../api";

export default function ActualizarPrestamo() {
    let {id}=useParams();
    let navegar=useNavigate();
    let [form,setForm]=useState( {});
    let [mensaje,setMensaje]=useState("");
    let [usuarios,setUsuarios]=useState([]);
    let [libros,setLibros]=useState([]);
    useEffect(()=> {
        pedir(`${API}/prestamos/${id}`).then(setForm).catch(e=>setMensaje(e.message));
        pedir(`${API}/usuarios`).then(setUsuarios).catch(e=>setMensaje(e.message));
        pedir(`${API}/libros`).then(setLibros).catch(e=>setMensaje(e.message));
    },[id]);
    function change(campo,valor) {
        setForm( {...form,[campo]:valor});
    }
    async function guardar(e) {
        e.preventDefault();
        try {
            let datos= {...form}; 
            datos.usuario_id=Number(datos.usuario_id);
            datos.libro_id=Number(datos.libro_id);
            let r=await pedir(`${API}/prestamos/${id}`, {
                method:"PUT",headers: {
                    "Content-Type":"application/json"
                },body:JSON.stringify(datos)
            });
            setMensaje(r.mensaje);
            navegar("/prestamos");
        }
        catch(e) {
            setMensaje(e.message);
        }
    }
    return <main className="contenedor">
                <h2>Actualizar préstamos</h2>
                <form className="formulario" onSubmit= {guardar}>
                    <label>Fecha préstamo<input type="date" value= {form.fecha_prestamo ?? ""}onChange= {e=>change("fecha_prestamo",e.target.value)}/></label>
                    <label>Fecha devolución<input type="date" value= {form.fecha_devolucion ?? ""}onChange= {e=>change("fecha_devolucion",e.target.value)}/></label>
                    <label>Estado<input type="text" value= {form.estado ?? ""}onChange= {e=>change("estado",e.target.value)}/></label>
                    <label>Usuario<select value= {form.usuario_id||""}onChange= {e=>change("usuario_id",e.target.value)}>
                        <option value="">Seleccione</option> {usuarios.map(x=><option key= {x.id}value= {x.id}> {x.nombre}</option>)}</select>
                    </label>
                    <label>Libro<select value= {form.libro_id||""}onChange= {e=>change("libro_id",e.target.value)}>
                        <option value="">Seleccione</option> {libros.map(x=><option key= {x.id}value= {x.id}> {x.titulo}</option>)}</select>
                    </label>
                    <button>Actualizar</button>
                    <button type="button" className="secundario" onClick= {()=>navegar("/prestamos")}>Cancelar</button>
                </form> {mensaje&&<p className="mensaje"> {mensaje}</p>}
            </main>
}