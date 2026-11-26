let conectar = require("../conexion/db")
class CategoriasController {
 listar = async (req,res) => { 
    try { 
        let [respuesta]=await conectar.query(
            "SELECT id, nombre, descripcion FROM categorias")
            return res.json(respuesta)
        } 
        catch(error) { 
            console.log(error)
            return res.json({mensaje:"Error al consultar categorias"})
        } 
    }
 consultar = async (req,res) => { 
    try { 
        let {id}=req.params
        let [respuesta]=await conectar.query(
            "SELECT id, nombre, descripcion FROM categorias WHERE id = ?",[id])
            if(respuesta.length===0) 
                return res.json({mensaje:"Categoria no encontrado"})
                return res.json(respuesta[0]) } 
                catch(error) { 
                    console.log(error)
                    return res.json({
                        mensaje:"Error al consultar categoria"})
                    } 
                }
 registrar = async (req,res) => { 
    try { 
        let {nombre, descripcion}=req.body
        await conectar.query(
            "INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)",[nombre, descripcion])
            return res.json({
                mensaje:"Categoria registrado correctamente"}) } 
                catch(error) { 
                    console.log(error)
                    return res.json({
                        mensaje:"Error al registrar categoria",error:error.message})
                    } 
                }
 actualizar = async (req,res) => { 
    try { 
        let {id}=req.params
        let {nombre, descripcion}=req.body
        let [registro]=await conectar.query(
            "SELECT id FROM categorias WHERE id = ?",[id])
            if(registro.length===0) 
                return res.json({
                    mensaje:"Categoria no encontrado"})
                    await conectar.query(
                        "UPDATE categorias SET nombre = ?, descripcion = ? WHERE id = ?",[nombre, descripcion,id])
                        return res.json({
                            mensaje:"Categoria actualizado correctamente"})
                        } catch(error) { console.log(error)
                            return res.json({
                                mensaje:"Error al actualizar categoria",error:error.message})
                            }
                        }
 eliminar = async (req,res) => { 
    try { 
        let {id}=req.params
        let [respuesta]=await conectar.query(
            "DELETE FROM categorias WHERE id = ?",[id])
            if(respuesta.affectedRows===0) 
                return res.json({
                mensaje:"Categoria no encontrado"})
                return res.json({
                    mensaje:"Categoria eliminado correctamente"})
                } catch(error) { 
                    console.log(error); return res.json({
                        mensaje:"Error al eliminar categoria"})
                    } 
            }
}
module.exports = CategoriasController;
