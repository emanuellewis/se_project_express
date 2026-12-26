const clothingItem = require("../models/clothingItem");
const { OK, CREATED, FORBIDDEN, handleError } = require("../utils/errors");

const createItem = (req, res) => {
  const { name, weather, imageUrl } = req.body;

  // El propietario se obtiene del token, no del cuerpo enviado por el cliente.
  clothingItem
    .create({ name, weather, imageUrl, owner: req.user._id })
    .then((item) => {
      res.status(CREATED).send({ data: item });
    })
    .catch((err) => handleError(err, res));
};

const getItem = (req, res) => {
  clothingItem
    .find({})
    .then((items) => res.status(OK).send(items))
    .catch((err) => handleError(err, res));
};

const deleteItem = (req, res) => {
  const { itemId } = req.params;

  // Primero comprobamos que la prenda exista; orFail convierte null en error 404.
  clothingItem
    .findById(itemId)
    .orFail()
    .then((item) => {
      // ObjectId es un objeto; lo convertimos a string para comparar los IDs.
      if (item.owner.toString() !== req.user._id) {
        const error = new Error(
          "You do not have permission to delete this item"
        );
        error.statusCode = FORBIDDEN;
        throw error;
      }

      // Solo el propietario puede eliminar la prenda y recibir el resultado.
      return item.deleteOne().then(() => res.status(OK).send({ data: item }));
    })
    .catch((err) => handleError(err, res));
};

const likeItem = (req, res) => {
  const { itemId } = req.params;

  // addToSet no agrega el mismo usuario dos veces; new devuelve la prenda actualizada.
  clothingItem
    .findByIdAndUpdate(
      itemId,
      { $addToSet: { likes: req.user._id } },
      { new: true }
    )
    .orFail()
    .then((item) => res.status(OK).send({ data: item }))
    .catch((err) => handleError(err, res));
};

const unlikeItem = (req, res) => {
  const { itemId } = req.params;

  // pull elimina solo el ID del usuario autenticado de la lista de likes.
  clothingItem
    .findByIdAndUpdate(
      itemId,
      { $pull: { likes: req.user._id } },
      { new: true }
    )
    .orFail()
    .then((item) => res.status(OK).send({ data: item }))
    .catch((err) => handleError(err, res));
};

module.exports = { createItem, getItem, deleteItem, likeItem, unlikeItem };
