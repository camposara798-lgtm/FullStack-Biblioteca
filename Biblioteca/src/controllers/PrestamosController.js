let conectar = require("../conexion/db")

class PrestamosController {
    listar = async (req,res) => {
        try {
            let [respuesta]=await conectar.query(`SELECT p.id, p.usuario_id, p.libro_id, p.fecha_prestamo, p.fecha_devolucion, p.estado, u.nombre AS usuario, l.titulo AS libro FROM prestamos p LEFT JOIN usuarios u ON p.usuario_id=u.id LEFT JOIN libros l ON p.libro_id=l.id`)
            return res.json(respuesta)
        }
        catch(error) {
            console.log(error)
            return res.json( {
                mensaje:"Error al consultar prestamos"
            })
        }
    }
    consultar = async (req,res) => {
        try {
            let {id}=req.params;
            let [respuesta]=await conectar.query("SELECT id, usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado FROM prestamos WHERE id = ?",[id])
            if(respuesta.length===0) return res.json( {
                mensaje:"Prestamo no encontrado"
            })
            return res.json(respuesta[0])
        }
        catch(error) {
            console.log(error)
            return res.json( {
                mensaje:"Error al consultar prestamo"
            })
        }
    }
    registrar = async (req,res) => {
        try {
            let {usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado}=req.body
            await conectar.query("INSERT INTO prestamos (usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado) VALUES (?, ?, ?, ?, ?)",[usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado])
            return res.json( {
                mensaje:"Prestamo registrado correctamente"
            })
        }
        catch(error) {
            console.log(error)
            return res.json( {
                mensaje:"Error al registrar prestamo",error:error.message
            })
        }
    }
    actualizar = async (req,res) => {
        try {
            let {id}=req.params
            let {usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado}=req.body
            let [registro]=await conectar.query("SELECT id FROM prestamos WHERE id = ?",[id])
            if(registro.length===0) return res.json( {
                mensaje:"Prestamo no encontrado"
            })
            await conectar.query("UPDATE prestamos SET usuario_id = ?, libro_id = ?, fecha_prestamo = ?, fecha_devolucion = ?, estado = ? WHERE id = ?",[usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado,id])
            return res.json( {
                mensaje:"Prestamo actualizado correctamente"
            })
        }
        catch(error) {
            console.log(error)
            return res.json( {
                mensaje:"Error al actualizar prestamo",error:error.message
            })
        }
    }
    eliminar = async (req,res) => {
        try {
            let {id}=req.params
            let [respuesta]=await conectar.query("DELETE FROM prestamos WHERE id = ?",[id])
            if(respuesta.affectedRows===0) return res.json( {
                mensaje:"Prestamo no encontrado"
            })
            return res.json( {
                mensaje:"Prestamo eliminado correctamente"
            })
        }
        catch(error) {
            console.log(error)
            return res.json( {
                mensaje:"Error al eliminar prestamo"
            })
        }
    }
}
module.exports = PrestamosController;