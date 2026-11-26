let express=require("express")
let router=express.Router()
let AutoresController=require("../controllers/AutoresController")

let controlador=new AutoresController()

router.get("/",controlador.listar)
router.get("/:id",controlador.consultar)
router.post("/",controlador.registrar)
router.put("/:id",controlador.actualizar)
router.delete("/:id",controlador.eliminar)

module.exports=router;
