let conectar = require("../conexion/db")

class UsuariosController {
    listar = async (req,res) => {
        try {
            let [respuesta]=await conectar.query("SELECT id, nombre, correo, telefono, estado FROM usuarios")
            return res.json(respuesta)
        }
        catch(error) {
            console.log(error)
            return res.json( {
                mensaje:"Error al consultar usuarios"
            })
        }
    }
    consultar = async (req,res) => {
        try {
            let {id}=req.params
            let [respuesta]=await conectar.query("SELECT id, nombre, correo, telefono, estado FROM usuarios WHERE id = ?",[id])
            if(respuesta.length===0) return res.json( {
                mensaje:"Usuario no encontrado"
            });
            return res.json(respuesta[0])
        }
        catch(error) {
            console.log(error);
            return res.json( {
                mensaje:"Error al consultar usuario"
            })
        }
    }
    registrar = async (req,res) => {
        try {
            let {nombre, correo, telefono, estado}=req.body
            await conectar.query("INSERT INTO usuarios (nombre, correo, telefono, estado) VALUES (?, ?, ?, ?)",[nombre, correo, telefono, estado]);
            return res.json( {
                mensaje:"Usuario registrado correctamente"
            })
        }
        catch(error) {
            console.log(error);
            return res.json( {
                mensaje:"Error al registrar usuario",error:error.message
            })
        }
    }
    actualizar = async (req,res) => {
        try {
            let {id}=req.params
            let {nombre, correo, telefono, estado}=req.body
            let [registro]=await conectar.query("SELECT id FROM usuarios WHERE id = ?",[id])
            if(registro.length===0) return res.json( {
                mensaje:"Usuario no encontrado"
            })
            await conectar.query("UPDATE usuarios SET nombre = ?, correo = ?, telefono = ?, estado = ? WHERE id = ?",[nombre, correo, telefono, estado,id]);
            return res.json( {
                mensaje:"Usuario actualizado correctamente"
            })
        }
        catch(error) {
            console.log(error)
            return res.json( {
                mensaje:"Error al actualizar usuario",error:error.message
            })
        }
    }
    eliminar = async (req,res) => {
        try {
            let {id}=req.params;
            let [respuesta]=await conectar.query("DELETE FROM usuarios WHERE id = ?",[id])
            if(respuesta.affectedRows===0) return res.json( {
                mensaje:"Usuario no encontrado"
            })
            return res.json( {
                mensaje:"Usuario eliminado correctamente"
            })
        }
        catch(error) {
            console.log(error)
            return res.json( {
                mensaje:"Error al eliminar usuario"
            })
        }
    }
}
module.exports = UsuariosController;