const gestor = new GestorPedidos();

gestor.agregarPedido(
  new Pedido(1, "Ana Pérez", [
    { nombre: "Zapatillas", precio: 39990, cantidad: 1 },
    { nombre: "Calcetines", precio: 4990, cantidad: 2 }
  ])
);

const lista = document.getElementById("lista-pedidos");

gestor.pedidos.forEach((pedido) => {
  const item = document.createElement("li");
  item.textContent = `Pedido #${pedido.id} - ${pedido.cliente} - ${pedido.estado} - $${pedido.calcularTotal().toLocaleString("es-CL")}`;
  lista.appendChild(item);
});