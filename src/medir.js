const { generarVentas } = require("./generador");
const {
  totalVendidoInst,
  ventaMayorInst,
  totalPorCiudadInst,
  primeraVentaInst,
  clientesRecurrentes,
  clientesRecurrentesSet,
  comprasPorCliente
} = require("./analitica");

const tamanos = [100, 1000, 10000, 100000];
const tablaOps = [];

for (const n of tamanos) {
  const data = generarVentas(n);
  const c1 = { ops: 0 }, c2 = { ops: 0 }, c3 = { ops: 0 }, c4 = { ops: 0 };

  primeraVentaInst(data, c1);
  totalVendidoInst(data, c2);
  ventaMayorInst(data, c3);
  totalPorCiudadInst(data, c4);

  tablaOps.push({
    n,
    "primeraVenta O(1)": c1.ops,
    "totalVendido O(n)": c2.ops,
    "ventaMayor O(n)": c3.ops,
    "totalPorCiudad O(n)": c4.ops
  });
}

console.log("=== CONTEO DE OPERACIONES ===");
console.table(tablaOps);

console.log("\n=== TIEMPO: clientesRecurrentes O(n^2) vs Set/Map O(n) ===");
for (const n of [1000, 2000, 4000, 8000]) {
  const data = generarVentas(n);
  console.time(`Original O(n^2) n=${n}`);
  clientesRecurrentes(data);
  console.timeEnd(`Original O(n^2) n=${n}`);

  console.time(`Set O(n) n=${n}`);
  clientesRecurrentesSet(data);
  console.timeEnd(`Set O(n) n=${n}`);

  console.time(`Map O(n) n=${n}`);
  comprasPorCliente(data);
  console.timeEnd(`Map O(n) n=${n}`);
}