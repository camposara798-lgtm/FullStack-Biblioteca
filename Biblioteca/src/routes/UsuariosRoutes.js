let express=require("express")
let router=express.Router()
let UsuariosController=require("../controllers/UsuariosController")

let controlador=new UsuariosController()

router.get("/",controlador.listar)
router.get("/:id",controlador.consultar)
router.post("/",controlador.registrar)
router.put("/:id",controlador.actualizar)
router.delete("/:id",controlador.eliminar)

module.exports=router;