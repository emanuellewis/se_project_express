const OK = 200;
const CREATED = 201;
const NO_CONTENT = 204;
const BAD_REQUEST = 400;
const UNAUTHORIZED = 401;
const FORBIDDEN = 403;
const NOT_FOUND = 404;
const CONFLICT = 409;
const INTERNAL_SERVER_ERROR = 500;

const handleError = (err, res) => {
  // Errores de validacion de Mongoose, identificadores invalidos o JSON corrupto.
  if (
    err.name === "ValidationError" ||
    err.name === "CastError" ||
    err.type === "entity.parse.failed"
  ) {
    return res.status(BAD_REQUEST).send({ message: "Invalid data provided" });
  }

  if (err.name === "DocumentNotFoundError") {
    return res
      .status(NOT_FOUND)
      .send({ message: "Requested resource not found" });
  }

  // MongoDB utiliza 11000 cuando se intenta repetir un campo unico.
  if (err.code === 11000) {
    return res
      .status(CONFLICT)
      .send({ message: "A user with this email already exists" });
  }

  // Los controladores y el middleware pueden asignar un estado a sus errores.
  if (
    [BAD_REQUEST, UNAUTHORIZED, FORBIDDEN, NOT_FOUND, CONFLICT].includes(
      err.statusCode
    )
  ) {
    return res.status(err.statusCode).send({ message: err.message });
  }

  // Solo los fallos inesperados se registran en la consola del servidor.
  // El cliente recibe un mensaje generico, sin detalles privados del servidor.
  console.error(err);
  return res
    .status(INTERNAL_SERVER_ERROR)
    .send({ message: "An error has occurred on the server." });
};

module.exports = {
  OK,
  CREATED,
  NO_CONTENT,
  BAD_REQUEST,
  UNAUTHORIZED,
  FORBIDDEN,
  NOT_FOUND,
  CONFLICT,
  INTERNAL_SERVER_ERROR,
  handleError,
};
