const clothingItem = require("../models/clothingItem");
const { OK, CREATED, NO_CONTENT, handleError } = require("../utils/errors");

const createItem = (req, res) => {
  const { name, weather, imageUrl } = req.body;

  clothingItem
    .create({ name, weather, imageUrl, owner: req.user._id })
    .then((item) => {
      res.status(CREATED).send({ data: item });
    })
    .catch((err) => {
      handleError(err, res);
    });
};

const getItem = (req, res) => {
  clothingItem
    .find({})
    .then((items) => {
      res.status(OK).send(items);
    })
    .catch((err) => {
      handleError(err, res);
    });
};

const deleteItem = (req, res) => {
  const { itemId } = req.params;

  clothingItem
    .findByIdAndDelete(itemId)
    .orFail()
    .then((item) => res.status(OK).send({ data: item }))
    .catch((err) => {
      handleError(err, res);
    });
};

const likeItem = (req, res) => {
  const { itemId } = req.params;

  clothingItem
    .findByIdAndUpdate(
      itemId,
      { $addToSet: { likes: req.user._id } },
      { new: true }
    )
    .orFail()
    .then((item) => res.status(OK).send({ data: item }))
    .catch((err) => {
      handleError(err, res);
    });
};

const unlikeItem = (req, res) => {
  const { itemId } = req.params;

  clothingItem
    .findByIdAndUpdate(
      itemId,
      { $pull: { likes: req.user._id } },
      { new: true }
    )
    .orFail()
    .then((item) => res.status(OK).send({ data: item }))
    .catch((err) => {
      handleError(err, res);
    });
};

module.exports = {
  createItem,
  getItem,
  deleteItem,
  handleError,
  likeItem,
  unlikeItem,
};
