let express=require("express")
let router=express.Router()
let PrestamosController=require("../controllers/PrestamosController")

let controlador=new PrestamosController()

router.get("/",controlador.listar)
router.get("/:id",controlador.consultar)
router.post("/",controlador.registrar)
router.put("/:id",controlador.actualizar)
router.delete("/:id",controlador.eliminar)

module.exports=router;
