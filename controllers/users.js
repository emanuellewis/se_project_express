const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const user = require("../models/user");
const validator = require("validator");
const { JWT_SECRET } = require("../utils/config");
const { OK, CREATED, BAD_REQUEST, handleError } = require("../utils/errors");

const createUser = (req, res) => {
  const { name, avatar, email, password } = req.body || {};

  if (
    [name, avatar, email, password].some(
      (value) => typeof value !== "string"
    ) ||
    !password.trim() ||
    Buffer.byteLength(password, "utf8") > 72
  ) {
    return res.status(BAD_REQUEST).send({ message: "Invalid data provided" });
  }

  return bcrypt
    .hash(password, 10)
    .then((hashedPassword) =>
      user.create({ name, avatar, email, password: hashedPassword })
    )
    .then((newUser) => {
      res.status(CREATED).send({
        _id: newUser._id,
        name: newUser.name,
        avatar: newUser.avatar,
        email: newUser.email,
      });
    })
    .catch((err) => handleError(err, res));
};

const login = (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password || !validator.isEmail(email)) {
    return res.status(BAD_REQUEST).send({
      message: "Invalid data provided",
    });
  }

  return user
    .findUserByCredentials(email, password)
    .then((foundUser) => {
      // El token contiene solo el identificador, no la contrasena ni el correo.
      const token = jwt.sign({ _id: foundUser._id }, JWT_SECRET, {
        expiresIn: "7d",
      });
      res.status(OK).send({ token });
    })
    .catch((err) => handleError(err, res));
};

// El middleware de autenticacion aporta req.user._id a las rutas protegidas.
const getCurrentUser = (req, res) =>
  user
    .findById(req.user._id)
    .orFail()
    .then((foundUser) => res.status(OK).send(foundUser))
    .catch((err) => handleError(err, res));

// Solo permitimos editar name y avatar; el cliente no puede cambiar el ID,
// email, password u otros campos usando esta ruta.
const updateUser = (req, res) => {
  const { name, avatar } = req.body || {};
  const updates = {};

  if (name !== undefined) {
    if (typeof name !== "string") {
      return res.status(BAD_REQUEST).send({ message: "Invalid data provided" });
    }
    updates.name = name;
  }

  if (avatar !== undefined) {
    if (typeof avatar !== "string") {
      return res.status(BAD_REQUEST).send({ message: "Invalid data provided" });
    }
    updates.avatar = avatar;
  }

  if (Object.keys(updates).length === 0) {
    return res.status(BAD_REQUEST).send({ message: "Invalid data provided" });
  }

  // new devuelve el perfil actualizado; runValidators comprueba los cambios.
  return user
    .findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    })
    .orFail()
    .then((updatedUser) => res.status(OK).send(updatedUser))
    .catch((err) => handleError(err, res));
};

module.exports = { createUser, login, getCurrentUser, updateUser };
