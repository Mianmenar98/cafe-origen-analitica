const { ventas: ventasBase } = require("./datos");
const { catalogo, ventasDiarias } = require("./catalogo");
const { generarVentas } = require("./generador");
const {
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  valorVenta,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  clientesRecurrentesSet,
  productoEstrellaPorCiudad,
  comboRegalo,
  primerClienteUnico,
  mejorSemana,
  parMasCercano
} = require("./analitica");

const argN = parseInt(process.argv[2], 10);
const usarGenerados = !isNaN(argN) && argN > 0;
const ventas = usarGenerados ? generarVentas(argN) : ventasBase;

const cop = (n) => `$${Math.round(n).toLocaleString("es-CO")}`;

console.time("Tiempo total del reporte v1.0");
console.log("=====================================================");
console.log(`   CAFÉ ORIGEN — REPORTE DE ANALÍTICA v1.0 (${ventas.length.toLocaleString("es-CO")} ventas)`);
console.log("=====================================================\n");

console.log("1. RESUMEN GENERAL");
console.log(`   Total vendido:   ${cop(totalVendido(ventas))}`);
console.log(`   Unidades:        ${unidadesVendidas(ventas).toLocaleString("es-CO")}`);
console.log(`   Ticket promedio: ${cop(ticketPromedio(ventas))}`);
const mayor = ventaMayor(ventas);
console.log(`   Venta mayor:     ${mayor ? `${mayor.producto} (${cop(valorVenta(mayor))})` : "N/A"}\n`);

console.log("2. VENTAS POR CIUDAD");
console.table(totalPorCiudad(ventas));

console.log("3. UNIDADES POR PRODUCTO");
console.table(unidadesPorProducto(ventas));

console.log("4. TOP 3 PRODUCTOS POR VALOR");
console.table(
  topProductosPorValor(ventas, 3).map((item) => ({
    producto: item.producto,
    valor: cop(item.valor)
  }))
);

console.log("5. RESUMEN POR DÍA (Ejemplo día con ventas y día sin ventas)");
const diaConVentas = ventasDelDia(ventas, "2026-09-01");
const diaSinVentas = ventasDelDia(ventas, "2026-12-31");
console.log(`   2026-09-01 -> Ventas: ${diaConVentas.length} | Total: ${cop(totalVendido(diaConVentas))} | Ticket prom: ${cop(ticketPromedio(diaConVentas))}`);
console.log(`   2026-12-31 -> Ventas: ${diaSinVentas.length} | Total: ${cop(totalVendido(diaSinVentas))} | Ticket prom: ${cop(ticketPromedio(diaSinVentas))}\n`);

console.log("6. ANÁLISIS COMERCIAL Y OPTIMIZACIONES (v1.0)");
const recurrentes = clientesRecurrentesSet(ventas);
console.log(`   Clientes recurrentes: ${recurrentes.length} (${recurrentes.slice(0, 5).join(", ")}${recurrentes.length > 5 ? "..." : ""})`);
console.log(`   Primer cliente único (cupón): ${primerClienteUnico(ventas) || "Ninguno"}`);
console.log("   Producto estrella por ciudad:");
console.table(productoEstrellaPorCiudad(ventas));

const combo87 = comboRegalo(catalogo, 87000);
console.log(`   Combo tarjeta regalo ($87.000): ${combo87 ? `${combo87[0].producto} + ${combo87[1].producto}` : "Sin combinación"}`);

const mejorSem = mejorSemana(ventasDiarias, 7);
console.log(`   Mejor semana septiembre (7 días): Inicia día ${mejorSem.diaInicio} con $${mejorSem.total.toLocaleString("es-CO")} mil`);

const presupuesto = parMasCercano(catalogo, 100000);
console.log(`   Par más cercano a $100.000: ${presupuesto ? `${presupuesto.productos[0].producto} + ${presupuesto.productos[1].producto} (${cop(presupuesto.total)})` : "Sin solución"}\n`);

console.timeEnd("Tiempo total del reporte v1.0");