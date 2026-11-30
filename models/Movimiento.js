const mongoose = require('mongoose');

const movimientoSchema = new mongoose.Schema({
  tipo: {
    type: String,
    enum: ['ALTA', 'ACTUALIZACION', 'BAJA'],
    required: true
  },
  productoCodigo: {
    type: String,
    required: true
  },
  productoNombre: {
    type: String,
    required: true
  },
  detalle: {
    type: String,
    required: true
  },
  fecha: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Movimiento', movimientoSchema);
