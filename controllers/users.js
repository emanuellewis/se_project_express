const user = require("../models/user");
const { OK, CREATED, handleError } = require("../utils/errors");

const getUsers = (req, res) => {
  user
    .find({})
    .then((users) => res.status(OK).send(users))
    .catch((err) => handleError(err, res));
};

const createUser = (req, res) => {
  const { name, avatar } = req.body;

  user
    .create({ name, avatar })
    .then((newUser) => {
      res.status(CREATED).send(newUser);
    })
    .catch((err) => {
      console.error(err);
      handleError(err, res);
    });
};

const getUser = (req, res) => {
  const { userId } = req.params;
  user
    .findById(userId)
    .orFail()
    .then((foundUser) => {
      res.status(OK).send(foundUser);
    })
    .catch((err) => {
      console.error(err);
      handleError(err, res);
    });
};

module.exports = { getUsers, createUser, getUser };
