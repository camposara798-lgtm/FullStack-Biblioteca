import {useEffect,useState}from "react"
import {useNavigate,useParams}from "react-router-dom";
import {API,pedir}from "../../api";

export default function ActualizarUsuarios() {
    let {id}=useParams();
    let navegar=useNavigate();
    let [form,setForm]=useState( {});
    let [mensaje,setMensaje]=useState("");
    useEffect(()=> {pedir(`${API}/usuarios/${id}`).then(setForm).catch(e=>setMensaje(e.message));},[id])
    function change(campo,valor) {
        setForm({...form,[campo]:valor});
    }
    async function guardar(e) {
        e.preventDefault();
        try {
            let datos= {...form}; 
            let r=await pedir(`${API}/usuarios/${id}`, {
                method:"PUT",headers: {
                    "Content-Type":"application/json"
                },body:JSON.stringify(datos)
            });
            setMensaje(r.mensaje);
            navegar("/usuarios");
        }
        catch(e) {
            setMensaje(e.message);
        }
    }
    return <main className="contenedor">
                <h2>Actualizar usuarios</h2>
                <form className="formulario" onSubmit= {guardar}>
                    <label>Nombre<input type="text" value= {form.nombre ?? ""}onChange= {e=>change("nombre",e.target.value)}/></label>
                    <label>Correo<input type="email" value= {form.correo ?? ""}onChange= {e=>change("correo",e.target.value)}/></label>
                    <label>Teléfono<input type="text" value= {form.telefono ?? ""}onChange= {e=>change("telefono",e.target.value)}/></label>
                    <label>Estado<input type="text" value= {form.estado ?? ""}onChange= {e=>change("estado",e.target.value)}/></label>
                    <button>Actualizar</button>
                    <button type="button" className="secundario" onClick= {()=>navegar("/usuarios")}>Cancelar</button>
                </form> {mensaje&&<p className="mensaje"> {mensaje}</p>}
            </main>;
}