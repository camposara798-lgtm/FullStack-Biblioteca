export const API="http://localhost:3000/api";
export async function pedir(url,opciones= {
}) {
    const respuesta=await fetch(url,opciones);
    const datos=await respuesta.json();
    if(!respuesta.ok) throw new Error(datos.mensaje||"Error en la solicitud");
    return datos;
}
