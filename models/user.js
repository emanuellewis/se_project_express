const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const { UNAUTHORIZED } = require("../utils/errors");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "The name field is required"],
    maxlength: 30,
    minlength: 2,
  },
  avatar: {
    type: String,
    required: [true, "The avatar field is required"],
    validate: {
      validator(value) {
        return validator.isURL(value);
      },
      message: "You must enter a valid URL",
    },
  },
  // Sprint 13: cada usuario tiene un correo unico y valido.
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    validate: {
      validator: validator.isEmail,
      message: "You must enter a valid email",
    },
  },
  // select: false evita incluir el hash en consultas normales.
  password: {
    type: String,
    required: true,
    select: false,
  },
});

// Se usa el mismo error para que el login no revele si existe el correo.
const invalidCredentials = () => {
  const error = new Error("Incorrect email or password");
  error.statusCode = UNAUTHORIZED;
  return error;
};

// Una funcion normal permite usar this para acceder al modelo de Mongoose.
userSchema.statics.findUserByCredentials = function findUserByCredentials(
  email,
  password
) {
  if (typeof email !== "string" || typeof password !== "string") {
    return Promise.reject(invalidCredentials());
  }

  // Solo durante el login solicitamos el hash excluido por select: false.
  return this.findOne({ email: email.trim().toLowerCase() })
    .select("+password")
    .then((foundUser) => {
      if (!foundUser) {
        throw invalidCredentials();
      }

      // bcrypt compara la contrasena ingresada con el hash almacenado.
      return bcrypt.compare(password, foundUser.password).then((matched) => {
        if (!matched) {
          throw invalidCredentials();
        }
        return foundUser;
      });
    });
};

module.exports = mongoose.model("user", userSchema);
