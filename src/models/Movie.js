const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  year: { type: Number, required: true },
  description: { type: String },
  genres: [{ type: String }], // array de géneros
  director: { type: String },
  duration: { type: Number }, // minutos
  type: { type: String, enum: ['movie','series'], default: 'movie' } // opcional
});

module.exports = mongoose.model('Movie', MovieSchema);
