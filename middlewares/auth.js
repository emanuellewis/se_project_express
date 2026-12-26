const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../utils/config");
const { UNAUTHORIZED } = require("../utils/errors");

// Un middleware se ejecuta antes del controlador de una ruta protegida.
const auth = (req, res, next) => {
  const { authorization } = req.headers;

  // Formato requerido: Authorization: Bearer <token>.
  if (
    typeof authorization !== "string" ||
    !authorization.startsWith("Bearer ")
  ) {
    return res.status(UNAUTHORIZED).send({ message: "Authorization required" });
  }

  const token = authorization.slice(7);

  try {
    // verify comprueba la firma y la fecha de vencimiento con la clave del servidor.
    const payload = jwt.verify(token, JWT_SECRET, { algorithms: ["HS256"] });

    // El token debe contener el identificador que se creo durante el login.
    if (
      !payload ||
      typeof payload._id !== "string" ||
      !/^[a-fA-F0-9]{24}$/.test(payload._id)
    ) {
      return res
        .status(UNAUTHORIZED)
        .send({ message: "Authorization required" });
    }

    // Los siguientes controladores pueden identificar al usuario autenticado.
    req.user = payload;
    return next();
  } catch (err) {
    // Un token invalido, alterado o vencido tiene el mismo codigo 401.
    return res.status(UNAUTHORIZED).send({ message: "Authorization required" });
  }
};

module.exports = auth;
