const mongoose = require("mongoose");
const validator = require("validator");

const clothingItem = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "The name field is required"],
    maxlength: 30,
    minlength: 2,
  },

  weather: {
    type: String,
    required: true,
    enum: ["hot", "warm", "cold"],
  },

  imageUrl: {
    type: String,
    required: [true, "The imageURL field is required"],
    validate: {
      validator(value) {
        return validator.isURL(value);
      },
      message: "You must enter a valid URL",
    },
  },

  // El propietario proviene del JWT del usuario que crea la prenda.
  // No generamos un ObjectId ficticio como valor predeterminado.
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },

  // Los likes comienzan vacios; cada elemento referencia un usuario.
  likes: {
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: "user" }],
    required: true,
    default: [],
  },

  // La fecha se genera cuando se crea la prenda.
  createdAt: {
    type: Date,
    required: true,
    default: Date.now,
  },
});

module.exports = mongoose.model("clothingItem", clothingItem);
