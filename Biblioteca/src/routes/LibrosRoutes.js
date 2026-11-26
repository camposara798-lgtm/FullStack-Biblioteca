let express=require("express")
let router=express.Router()
let LibrosController=require("../controllers/LibrosController")

let controlador=new LibrosController()

router.get("/",controlador.listar)
router.get("/:id",controlador.consultar)
router.post("/",controlador.registrar)
router.put("/:id",controlador.actualizar)
router.delete("/:id",controlador.eliminar)

module.exports=router;