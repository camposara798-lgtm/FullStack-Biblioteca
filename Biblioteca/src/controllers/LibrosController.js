let conectar = require("../conexion/db")

class LibrosController {
 listar = async (req,res) => { 
    try { 
        let [respuesta]=await conectar.query(
            `SELECT l.id, l.titulo, l.isbn, l.anio_publicacion, l.cantidad, l.autor_id, l.categoria_id, a.nombre AS autor, 
            c.nombre AS categoria FROM libros l LEFT JOIN autores a ON l.autor_id=a.id LEFT JOIN categorias 
            c ON l.categoria_id=c.id`)
            return res.json(respuesta)
        } catch(error) { 
            console.log(error)
            return res.json({
                mensaje:"Error al consultar libros"
            })
        } 
    }
 consultar = async (req,res) => { 
    try { 
        let {id}=req.params; 
        let [respuesta]=await conectar.query(
            "SELECT id, titulo, isbn, anio_publicacion, cantidad, autor_id, categoria_id FROM libros WHERE id = ?",[id])
            if(respuesta.length===0) 
                return res.json({
                    mensaje:"Libro no encontrado"
                })
                return res.json(respuesta[0])
        } catch(error) { 
            console.log(error)
            return res.json({
                mensaje:"Error al consultar libro"
            })
        } 
    }
 registrar = async (req,res) => { 
    try { 
        let {titulo, isbn, anio_publicacion, cantidad, autor_id, categoria_id}=req.body
            await conectar.query(
                "INSERT INTO libros (titulo, isbn, anio_publicacion, cantidad, autor_id, categoria_id) VALUES (?, ?, ?, ?, ?, ?)",[titulo, isbn, anio_publicacion, cantidad, autor_id, categoria_id])
                return res.json({
                    mensaje:"Libro registrado correctamente"
                })
        } catch(error) { 
            console.log(error); return res.json({
                mensaje:"Error al registrar libro",error:error.message
            })
        } 
    }
 actualizar = async (req,res) => { 
    try { 
        let {id}=req.params; let {titulo, isbn, anio_publicacion, cantidad, autor_id, categoria_id}=req.body; let [registro]=await conectar.query(
            "SELECT id FROM libros WHERE id = ?",[id])
            if(registro.length===0) return res.json({
                mensaje:"Libro no encontrado"})
                await conectar.query(
                    "UPDATE libros SET titulo = ?, isbn = ?, anio_publicacion = ?, cantidad = ?, autor_id = ?, categoria_id = ? WHERE id = ?",[titulo, isbn, anio_publicacion, cantidad, autor_id, categoria_id,id]); return res.json({mensaje:"Libro actualizado correctamente"}); } catch(error) { console.log(error); return res.json({mensaje:"Error al actualizar libro",error:error.message}); } }
 eliminar = async (req,res) => { 
    try { 
        let {id}=req.params
        let [respuesta]=await conectar.query(
            "DELETE FROM libros WHERE id = ?",[id])
            if(respuesta.affectedRows===0) 
                return res.json({
                    mensaje:"Libro no encontrado"
                }); return res.json({
                    mensaje:"Libro eliminado correctamente"
                })
        } catch(error) { 
            console.log(error) 
            return res.json({
                mensaje:"Error al eliminar libro"
            })
        } 
    }
}
module.exports = LibrosController;