import {useEffect,useState}from "react";
import {useNavigate,useParams}from "react-router-dom";
import {API,pedir}from "../../api";

export default function ActualizarCategoria() {
    let {id}=useParams()
    let navegar=useNavigate()
    let [form,setForm]=useState( {})
    let [mensaje,setMensaje]=useState("")
    useEffect(()=> {
        pedir(`${API}/categorias/${id}`).then(setForm).catch(e=>setMensaje(e.message))
    },[id])
    function change(campo,valor) {
        setForm( {
            ...form,[campo]:valor
        });
    }
    async function guardar(e) {
        e.preventDefault();
        try {
            let datos= {
                ...form
            }; let r=await pedir(`${API}/categorias/${id}`, {
                method:"PUT",headers: {
                    "Content-Type":"application/json"
                },body:JSON.stringify(datos)
            });
            setMensaje(r.mensaje);
            navegar("/categorias");
        }
        catch(e) {
            setMensaje(e.message);
        }
    }
    return <main className="contenedor">
        <h2>Actualizar categorías</h2>
        <form className="formulario" onSubmit= {guardar}>
            <label>Nombre<input type="text" value= {form.nombre ?? ""}onChange= {
                e=>change("nombre",e.target.value)
            }/></label>
    <label>Descripción<input type="text" value= {
        form.descripcion ?? ""
    }onChange= {e=>change("descripcion",e.target.value)}/></label>
    <button>Actualizar</button>
    <button type="button" className="secundario" onClick= {()=>navegar("/categorias")}>Cancelar</button></form> {mensaje&&<p className="mensaje"> {mensaje}</p>}
    </main>
}