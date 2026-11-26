let express = require('express')
let cors = require('cors')

let routes = require('./src/routes/UsuariosRoutes')
let UsuariosRoutes = require('./src/routes/UsuariosRoutes')
let AutoresRoutes = require('./src/routes/AutoresRoutes')
let CategoriasRoutes = require('./src/routes/CategoriasRoutes')
let LibrosRoutes = require('./src/routes/LibrosRoutes')
let PrestamosRoutes = require('./src/routes/PrestamosRoutes')
let PORT = 3000

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/usuarios', require('./src/routes/UsuariosRoutes'))
app.use('/api/autores', require('./src/routes/AutoresRoutes'))
app.use('/api/categorias', require('./src/routes/CategoriasRoutes'))
app.use('/api/libros', require('./src/routes/LibrosRoutes'))
app.use('/api/prestamos', require('./src/routes/PrestamosRoutes'))

app.listen(PORT, () => {
  console.log('Servidor ejecutandose'+ PORT)
});