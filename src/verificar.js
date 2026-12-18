const { ventas } = require("./datos");
const {
  totalVendido,
  totalVendidoM,
  unidadesVendidas,
  unidadesVendidasM,
  ventasPorCiudad,
  ventasPorCiudadM,
  clientesRecurrentes,
  clientesRecurrentesSet,
  comprasPorCliente
} = require("./analitica");

function comparar(nombre, a, b) {
  const estado = JSON.stringify(a) === JSON.stringify(b) ? "OK" : "DIFERENTE";
  console.log(`${nombre}: ${estado} (${JSON.stringify(a)} vs ${JSON.stringify(b)})`);
}

console.log("=== VERIFICACIÓN DE EQUIVALENCIA ===");
comparar("totalVendido vs totalVendidoM", totalVendido(ventas), totalVendidoM(ventas));
comparar("unidadesVendidas vs unidadesVendidasM", unidadesVendidas(ventas), unidadesVendidasM(ventas));
comparar("ventasPorCiudad vs ventasPorCiudadM (Medellín)", ventasPorCiudad(ventas, "Medellín"), ventasPorCiudadM(ventas, "Medellín"));

const recOrig = [...clientesRecurrentes(ventas)].sort();
const recSet = [...clientesRecurrentesSet(ventas)].sort();
const recMap = [...comprasPorCliente(ventas).recurrentes].sort();

comparar("clientesRecurrentes vs Set", recOrig, recSet);
comparar("clientesRecurrentes vs Map", recOrig, recMap);