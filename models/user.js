const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, `The name field is required`],
    maxlength: 30,
    minlength: 2,
  },
  avatar: {
    type: String,
    required: [true, `The avatar field is required`],
    validate: {
      validator(value) {
        return validator.isURL(value);
      },
      message: `You must enter a valid URL`,
    },
  },
});

module.exports = mongoose.model("user", userSchema);
