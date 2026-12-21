class Pedido {
  constructor(id, cliente, productos) {
    this.id = id;
    this.cliente = cliente;
    this.productos = productos;
    this.estado = "pendiente";
    this.pagoConfirmado = false;
  }

  calcularTotal() {
    return this.productos.reduce(
      (total, producto) => total + producto.precio * producto.cantidad,
      0
    );
  }

  confirmarPago(confirmacion) {
    if (confirmacion !== true) {
      return false;
    }

    this.pagoConfirmado = true;
    this.cambiarEstado("pagado");
    return true;
  }

  cambiarEstado(nuevoEstado) {
    const estadosValidos = [
      "pendiente",
      "pagado",
      "enviado",
      "entregado",
      "cancelado"
    ];

    if (!estadosValidos.includes(nuevoEstado)) {
      throw new Error("Estado de pedido no válido");
    }

    if (nuevoEstado === "pagado" && !this.pagoConfirmado) {
      throw new Error("El pago no ha sido confirmado");
    }

    this.estado = nuevoEstado;
  }
}

class GestorPedidos {
  constructor() {
    this.pedidos = [];
  }

  agregarPedido(pedido) {
    this.pedidos.push(pedido);
  }

  buscarPorId(id) {
    return this.pedidos.find((pedido) => pedido.id === id);
  }
}

if (typeof module !== "undefined") {
  module.exports = { Pedido, GestorPedidos };
}
