const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const mainRouter = require("./routes/index");
const { handleError } = require("./utils/errors");

const app = express();
const { PORT = 3001, MONGODB_URI = "mongodb://127.0.0.1:27017/wtwr_db" } =
  process.env;

// CORS permite que el frontend haga peticiones desde otro origen.
app.use(cors());
// express.json transforma los cuerpos JSON en req.body antes de las rutas.
app.use(express.json());

// Ya no se asigna un usuario de prueba. auth comprueba el JWT en rutas privadas.
app.use("/", mainRouter);

// Express envia aqui los errores de middleware, como un cuerpo JSON invalido.
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }
  return handleError(err, res);
});

// Primero se conecta MongoDB para evitar aceptar peticiones sin base de datos.
if (require.main === module) {
  mongoose
    .connect(MONGODB_URI)
    .then(() => {
      process.stdout.write("Connected to the DB\n");
      app.listen(PORT, () => {
        process.stdout.write(`App listening at port ${PORT}\n`);
      });
    })
    .catch((err) => {
      console.error(err);
      process.exitCode = 1;
    });
}

// Exportar app permite probar los endpoints sin abrir otro servidor automaticamente.
module.exports = app;
