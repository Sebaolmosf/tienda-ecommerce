const assert = require("node:assert");
const { Pedido } = require("../js/pedidos.js");

const pedido = new Pedido(1, "Ana Pérez", [
  { nombre: "Zapatillas", precio: 39990, cantidad: 1 },
  { nombre: "Calcetines", precio: 4990, cantidad: 2 }
]);

// Prueba del cálculo del total
assert.strictEqual(pedido.calcularTotal(), 49970);

// Prueba de confirmación del pago
assert.strictEqual(pedido.pagoConfirmado, false);
assert.strictEqual(pedido.confirmarPago(false), false);
assert.strictEqual(pedido.estado, "pendiente");

assert.strictEqual(pedido.confirmarPago(true), true);
assert.strictEqual(pedido.pagoConfirmado, true);
assert.strictEqual(pedido.estado, "pagado");

// Prueba de estados no válidos
assert.throws(() => pedido.cambiarEstado("inexistente"));

// Prueba de pago sin confirmación
const segundoPedido = new Pedido(2, "Carlos Soto", []);
assert.throws(() => segundoPedido.cambiarEstado("pagado"));
assert.strictEqual(segundoPedido.estado, "pendiente");

console.log("Pruebas superadas");
