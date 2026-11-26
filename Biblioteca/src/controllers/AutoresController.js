let conectar = require("../conexion/db")

class AutoresController {
 listar = async(req,res)=>{ 
    try { 
        let [respuesta]=await conectar.query(
            "SELECT id, nombre, nacionalidad, fecha_nacimiento FROM autores"
        ) 
        return res.json(respuesta) 
    } 
    catch(error){ 
        console.log(error) 
        return res.json(
            {mensaje:"Error al consultar autores"
            }) 
        } 
    }
 consultar = async (req,res) => { 
    try { let {id}=req.params; let [respuesta]=await conectar.query(
        "SELECT id, nombre, nacionalidad, fecha_nacimiento FROM autores WHERE id = ?",[id]) 
        if(respuesta.length===0) 
            return res.json({
        mensaje:"Autor no encontrado"
    }); 
    return res.json(
        respuesta[0]) 
    } 
        catch(error) { console.log(error); 
            return res.json({mensaje:"Error al consultar autor"})
        } 
    }
 registrar = async (req,res) => { 
    try { 
        let {nombre, nacionalidad, fecha_nacimiento}=req.body; await conectar.query(
            "INSERT INTO autores (nombre, nacionalidad, fecha_nacimiento) VALUES (?, ?, ?)",[nombre, nacionalidad, fecha_nacimiento]) 
            return res.json({mensaje:"Autor registrado correctamente"}); 
        } 
        catch(error) { 
            console.log(error); 
            return res.json({
                mensaje:"Error al registrar autor",error:error.message
            }) 
            } 
        }
 actualizar = async (req,res) => { 
    try { 
        let {id}=req.params; let {nombre, nacionalidad, fecha_nacimiento}=req.body 
        let [registro]=await conectar.query(
            "SELECT id FROM autores WHERE id = ?",[id]) 
            if(registro.length===0) 
                return res.json({mensaje:"Autor no encontrado"
            }); await conectar.query(
            "UPDATE autores SET nombre = ?, nacionalidad = ?, fecha_nacimiento = ? WHERE id = ?",[nombre, nacionalidad, fecha_nacimiento,id]) 
            return res.json({mensaje:"Autor actualizado correctamente"}); 
        } catch(error) { 
            console.log(error)
            return res.json({mensaje:"Error al actualizar autor",error:error.message})
        } 
    };
 eliminar = async (req,res) => { 
    try { 
        let {id}=req.params; 
        let [respuesta]=await conectar.query(
            "DELETE FROM autores WHERE id = ?",[id])
            if(respuesta.affectedRows===0) 
                return res.json({mensaje:"Autor no encontrado"})
            return res.json({mensaje:"Autor eliminado correctamente"}) 
        } catch(error) { 
            console.log(error); 
            return res.json({mensaje:"Error al eliminar autor"})
        } 
    }
}
module.exports = AutoresController;