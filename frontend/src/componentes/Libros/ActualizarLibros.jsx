import {useEffect,useState}from "react";
import {useNavigate,useParams}from "react-router-dom";
import {API,pedir}from "../../api";

export default function ActualizarLibro() {
    let {id}=useParams();
    let navegar=useNavigate();
    let [form,setForm]=useState( {});
    let [mensaje,setMensaje]=useState("");
    let [autores,setAutores]=useState([]);
    let [categorias,setCategorias]=useState([]);
    useEffect(()=> {
        pedir(`${API}/libros/${id}`).then(setForm).catch(e=>setMensaje(e.message));
        pedir(`${API}/autores`).then(setAutores).catch(e=>setMensaje(e.message));
        pedir(`${API}/categorias`).then(setCategorias).catch(e=>setMensaje(e.message));
    },[id]);
    function change(campo,valor) {
        setForm( {...form,[campo]:valor});
    }
    async function guardar(e) {
        e.preventDefault();
        try {
            let datos= {...form}
            datos.anio_publicacion=datos.anio_publicacion?Number(datos.anio_publicacion):null;
            datos.cantidad=datos.cantidad?Number(datos.cantidad):null;
            datos.autor_id=Number(datos.autor_id);
            datos.categoria_id=Number(datos.categoria_id);
            let r=await pedir(`${API}/libros/${id}`, {
                method:"PUT",headers: {
                    "Content-Type":"application/json"
                },body:JSON.stringify(datos)
            });
            setMensaje(r.mensaje);
            navegar("/libros");
        }
        catch(e) {
            setMensaje(e.message);
        }
    }
    return <main className="contenedor">
                <h2>Actualizar libros</h2><form className="formulario" onSubmit= {guardar}>
                    <label>Título<input type="text" value= {form.titulo ?? ""}onChange= {e=>change("titulo",e.target.value)}/></label>
                    <label>ISBN<input type="text" value= {form.isbn ?? ""}onChange= {e=>change("isbn",e.target.value)}/></label>
                    <label>Año de publicación<input type="number" value= {form.anio_publicacion ?? ""}onChange= {e=>change("anio_publicacion",e.target.value)}/></label>
                    <label>Cantidad<input type="number" value= {form.cantidad ?? ""}onChange= {e=>change("cantidad",e.target.value)}/></label>
                    <label>Autor<select value= {form.autor_id||""}onChange= {e=>change("autor_id",e.target.value)}>
                        <option value="">Seleccione</option> {autores.map(x=><option key= {x.id}value= {x.id}>{x.nombre}</option>)}</select>
                    </label>
                    <label>Categoría<select value= {form.categoria_id||""}onChange= {e=>change("categoria_id",e.target.value)}>
                        <option value="">Seleccione</option> {categorias.map(x=><option key= {x.id}value= {x.id}>{x.nombre}</option>)}</select>
                    </label>
                    <button>Actualizar</button>
                    <button type="button" className="secundario" onClick= {()=>navegar("/libros")}>Cancelar</button></form> {mensaje&&<p className="mensaje"> {mensaje}</p>}
            </main>
}