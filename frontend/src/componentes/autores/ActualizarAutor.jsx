import {useEffect,useState} from "react"
import {useNavigate,useParams} from "react-router-dom"
import {API,pedir} from "../../api"
export default function ActualizarAutor() {
    let {id}=useParams()
    let navegar=useNavigate()
    let [form,setForm]=useState({})
    let [mensaje,setMensaje]=useState("")
    useEffect(()=> {
        pedir(`${API}/autores/${id}`).then(setForm).catch(e=>setMensaje(e.message))
    },[id])
    function change(campo,valor){setForm({...form,[campo]:valor})
    }async function guardar(e){e.preventDefault()
        try {
            let datos= {...form} 
            let r=await pedir(`${API}/autores/${id}`, {
                method:"PUT",headers: {
                    "Content-Type":"application/json"
                },body:JSON.stringify(datos)
            })
            setMensaje(r.mensaje);
            navegar("/autores");
        }
        catch(e) {
            setMensaje(e.message);
        }
    }
    return <main className="contenedor">
        <h2>Actualizar autores</h2>
        <form className="formulario" onSubmit= {guardar}>
        <label>Nombre<input type="text" value= {form.nombre ?? ""}onChange= {e=>change("nombre",e.target.value)}/></label>
        <label>Nacionalidad<input type="text" value= {form.nacionalidad ?? ""}onChange= {e=>change("nacionalidad",e.target.value)}/></label><label>Fecha de nacimiento<input type="date" value= {form.fecha_nacimiento ?? ""}onChange= {e=>change("fecha_nacimiento",e.target.value)}/></label>
        <button>Actualizar</button>
        <button type="button" className="secundario" onClick= {()=>navegar("/autores")}>Cancelar</button></form>{mensaje&&<p className="mensaje"> {mensaje}</p>}
    </main>
}