const OK = 200;
const CREATED = 201;
const NO_CONTENT = 204;
const BAD_REQUEST = 400;
const NOT_FOUND = 404;
const INTERNAL_SERVER_ERROR = 500;

const handleError = (err, res) => {
  // Usandolo para que el debug sea mas facil de hacer
  console.error(err);

  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(BAD_REQUEST).send({ message: "Invalid data provided" });
  }
  if (err.name === "DocumentNotFoundError") {
    return res
      .status(NOT_FOUND)
      .send({ message: "Requested resource not found" });
  }
  return res
    .status(INTERNAL_SERVER_ERROR)
    .send({ message: "An error has occurred on the server" });
};

module.exports = {
  OK,
  CREATED,
  NO_CONTENT,
  BAD_REQUEST,
  NOT_FOUND,
  INTERNAL_SERVER_ERROR,
  handleError,
};
