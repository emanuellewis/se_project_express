// La clave del JWT debe mantenerse privada y fuera del repositorio.
// En desarrollo se permite una clave de prueba; en produccion es obligatoria.
const { NODE_ENV, JWT_SECRET } = process.env;

if (NODE_ENV === "production" && !JWT_SECRET) {
  throw new Error("JWT_SECRET must be set in production");
}

module.exports = {
  JWT_SECRET: JWT_SECRET || "dev-only-wtwr-secret",
};
