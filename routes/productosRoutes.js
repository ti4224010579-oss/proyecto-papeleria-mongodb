const express = require('express');
const router = express.Router();
const Producto = require('../models/Producto');
const Movimiento = require('../models/Movimiento');

// CREATE - Registrar nuevo producto y guardar movimiento
router.post('/', async (req, res) => {
  try {
    const nuevoProducto = new Producto(req.body);
    const guardado = await nuevoProducto.save();

    await Movimiento.create({
      tipo: 'ALTA',
      productoCodigo: guardado.codigo,
      productoNombre: guardado.nombre,
      detalle: `Registro inicial con stock: ${guardado.stock} y precio: $${guardado.precio}`
    });

    res.status(201).json(guardado);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al registrar producto', error: error.message });
  }
});

// READ - Consultar todos los productos
router.get('/', async (req, res) => {
  try {
    const productos = await Producto.find().sort({ fechaRegistro: -1 });
    res.json(productos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al consultar productos', error: error.message });
  }
});

// READ - Consultar historial de movimientos
router.get('/movimientos', async (req, res) => {
  try {
    const movimientos = await Movimiento.find().sort({ fecha: -1 }).limit(20);
    res.json(movimientos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al consultar movimientos', error: error.message });
  }
});

// UPDATE - Actualizar producto por ID
router.put('/:id', async (req, res) => {
  try {
    const actualizado = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!actualizado) return res.status(404).json({ mensaje: 'Producto no encontrado' });

    await Movimiento.create({
      tipo: 'ACTUALIZACION',
      productoCodigo: actualizado.codigo,
      productoNombre: actualizado.nombre,
      detalle: `Actualización de datos — Precio: $${actualizado.precio}, Stock: ${actualizado.stock}`
    });

    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar producto', error: error.message });
  }
});

// DELETE - Eliminar producto por ID
router.delete('/:id', async (req, res) => {
  try {
    const eliminado = await Producto.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ mensaje: 'Producto no encontrado' });

    await Movimiento.create({
      tipo: 'BAJA',
      productoCodigo: eliminado.codigo,
      productoNombre: eliminado.nombre,
      detalle: 'Producto eliminado del catálogo'
    });

    res.json({ mensaje: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar producto', error: error.message });
  }
});

module.exports = router;
