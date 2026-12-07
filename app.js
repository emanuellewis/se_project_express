const express = require("express");
const mongoose = require("mongoose");
const mainRouter = require("./routes/index"); // Pasa por Index asi se tienen todas las rutas a traves de un solo file, asi todo se controla fuera de APP.JS

const app = express();
const { PORT = 3001 } = process.env;

mongoose
  .connect("mongodb://127.0.0.1:27017/wtwe_db")
  .then(() => {
    console.log(`Connected to the DB`);
  })
  .catch((err) => {
    console.log(err);
  });

app.use(express.json());
app.use("/", mainRouter);

app.listen(PORT, () => {
  console.log(`App listening at port ${PORT}`);
});
