// --- Utilidades de normalización ---
function normalizarCiudad(ciudad) {
  const limpia = ciudad.trim().toLowerCase();
  if (!limpia) return "";
  return limpia.charAt(0).toUpperCase() + limpia.slice(1);
}

// --- MiniReto 2: Indicadores con ciclos ---
function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) {
    total += valorVenta(venta);
  }
  return total;
}

function unidadesVendidas(ventas) {
  let unidades = 0;
  for (const venta of ventas) {
    unidades += venta.cantidad;
  }
  return unidades;
}

function ventaMayor(ventas) {
  if (ventas.length === 0) return null;
  let mayor = ventas[0];
  for (let i = 1; i < ventas.length; i++) {
    if (valorVenta(ventas[i]) > valorVenta(mayor)) {
      mayor = ventas[i];
    }
  }
  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let validas = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      validas++;
    }
  }
  return validas === 0 ? 0 : total / validas;
}

function ventasPorCiudad(ventas, ciudad) {
  const objetivo = ciudad.trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === objetivo) {
      total += valorVenta(venta);
    }
  }
  return total;
}

function primeraVenta(ventas) {
  return ventas.length > 0 ? ventas[0] : null;
}

// --- MiniReto 3: Versiones con métodos, agrupaciones y rankings ---
function totalVendidoM(ventas) {
  return ventas.reduce((acc, v) => acc + valorVenta(v), 0);
}

function unidadesVendidasM(ventas) {
  return ventas.reduce((acc, v) => acc + v.cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const objetivo = ciudad.trim().toLowerCase();
  return ventas
    .filter((v) => v.ciudad.trim().toLowerCase() === objetivo)
    .reduce((acc, v) => acc + valorVenta(v), 0);
}

function totalPorCiudad(ventas) {
  const resultado = {};
  for (const venta of ventas) {
    const ciudad = normalizarCiudad(venta.ciudad);
    resultado[ciudad] = (resultado[ciudad] || 0) + valorVenta(venta);
  }
  return resultado;
}

function unidadesPorProducto(ventas) {
  const resultado = {};
  for (const venta of ventas) {
    resultado[venta.producto] = (resultado[venta.producto] || 0) + venta.cantidad;
  }
  return resultado;
}

function topProductosPorValor(ventas, k = 3) {
  const totales = {};
  for (const venta of ventas) {
    totales[venta.producto] = (totales[venta.producto] || 0) + valorVenta(venta);
  }
  return Object.entries(totales)
    .map(([producto, valor]) => ({ producto, valor }))
    .sort((a, b) => b.valor - a.valor)
    .slice(0, k);
}

// --- MiniReto 4: Filtro por fecha ---
function ventasDelDia(ventas, fecha) {
  return ventas.filter((v) => v.fecha === fecha);
}

// --- MiniReto 5: Versiones instrumentadas ---
function totalVendidoInst(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contador.ops++;
    total += valorVenta(venta);
  }
  return total;
}

function ventaMayorInst(ventas, contador) {
  if (ventas.length === 0) return null;
  let mayor = ventas[0];
  for (let i = 1; i < ventas.length; i++) {
    contador.ops++;
    if (valorVenta(ventas[i]) > valorVenta(mayor)) {
      mayor = ventas[i];
    }
  }
  return mayor;
}

function totalPorCiudadInst(ventas, contador) {
  const resultado = {};
  for (const venta of ventas) {
    contador.ops++;
    const ciudad = normalizarCiudad(venta.ciudad);
    resultado[ciudad] = (resultado[ciudad] || 0) + valorVenta(venta);
  }
  return resultado;
}

function primeraVentaInst(ventas, contador) {
  contador.ops++;
  return ventas.length > 0 ? ventas[0] : null;
}

// --- MiniReto 7: Cadena de métodos vs Una pasada ---
function totalCiudadCadena(ventas, ciudad) {
  const objetivo = ciudad.trim().toLowerCase();
  return ventas
    .map((v) => ({ ...v, ciudadNorm: v.ciudad.trim().toLowerCase() }))
    .filter((v) => v.ciudadNorm === objetivo)
    .map((v) => valorVenta(v))
    .reduce((acc, val) => acc + val, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
  const objetivo = ciudad.trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === objetivo) {
      total += valorVenta(venta);
    }
  }
  return total;
}

// --- MiniReto 6: Clientes recurrentes O(n^2) ---
function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (
        ventas[i].cliente === ventas[j].cliente &&
        !recurrentes.includes(ventas[i].cliente)
      ) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

// --- MiniReto 9: Clientes recurrentes optimizados O(n) ---
function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();
  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }
  return Array.from(recurrentes);
}

function comprasPorCliente(ventas) {
  const conteo = new Map();
  for (const venta of ventas) {
    conteo.set(venta.cliente, (conteo.get(venta.cliente) || 0) + 1);
  }
  const recurrentes = [];
  for (const [cliente, cantidad] of conteo.entries()) {
    if (cantidad > 1) recurrentes.push(cliente);
  }
  return { conteo, recurrentes };
}

// --- MiniReto 10: Combos de regalo y frecuencias O(n) ---
function comboRegaloBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }
  return null;
}

function comboRegalo(catalogo, valor) {
  const vistos = new Map();
  for (const item of catalogo) {
    const complemento = valor - item.precio;
    if (vistos.has(complemento)) {
      return [vistos.get(complemento), item];
    }
    vistos.set(item.precio, item);
  }
  return null;
}

function productoEstrellaPorCiudad(ventas) {
  const conteos = new Map();
  for (const venta of ventas) {
    const ciudad = normalizarCiudad(venta.ciudad);
    if (!conteos.has(ciudad)) {
      conteos.set(ciudad, new Map());
    }
    const mapaProd = conteos.get(ciudad);
    mapaProd.set(venta.producto, (mapaProd.get(venta.producto) || 0) + 1);
  }

  const resultado = {};
  for (const [ciudad, mapaProd] of conteos.entries()) {
    let estrella = null;
    let maxApariciones = -1;
    for (const [producto, apariciones] of mapaProd.entries()) {
      if (apariciones > maxApariciones) {
        maxApariciones = apariciones;
        estrella = producto;
      }
    }
    resultado[ciudad] = { producto: estrella, apariciones: maxApariciones };
  }
  return resultado;
}

function primerClienteUnico(ventas) {
  const conteo = new Map();
  for (const venta of ventas) {
    conteo.set(venta.cliente, (conteo.get(venta.cliente) || 0) + 1);
  }
  for (const venta of ventas) {
    if (conteo.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }
  return null;
}

// --- MiniReto 11: Ventana deslizante y dos punteros ---
function mejorSemanaBruta(dias, k = 7) {
  if (k > dias.length || k <= 0) return null;
  let maxSuma = -Infinity;
  let diaInicio = 0;
  for (let i = 0; i <= dias.length - k; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) {
      suma += dias[j];
    }
    if (suma > maxSuma) {
      maxSuma = suma;
      diaInicio = i;
    }
  }
  return { diaInicio: diaInicio + 1, total: maxSuma };
}

function mejorSemana(dias, k = 7) {
  if (k > dias.length || k <= 0) return null;
  let sumaActual = 0;
  for (let i = 0; i < k; i++) {
    sumaActual += dias[i];
  }
  let maxSuma = sumaActual;
  let diaInicio = 0;

  for (let i = k; i < dias.length; i++) {
    sumaActual = sumaActual + dias[i] - dias[i - k];
    if (sumaActual > maxSuma) {
      maxSuma = sumaActual;
      diaInicio = i - k + 1;
    }
  }
  return { diaInicio: diaInicio + 1, total: maxSuma };
}

function parMasCercano(catalogo, presupuesto) {
  const ordenados = [...catalogo].sort((a, b) => a.precio - b.precio);
  let izq = 0;
  let der = ordenados.length - 1;
  let mejorPar = null;
  let mejorSuma = -1;

  while (izq < der) {
    const suma = ordenados[izq].precio + ordenados[der].precio;
    if (suma <= presupuesto) {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejorPar = [ordenados[izq], ordenados[der]];
      }
      izq++;
    } else {
      der--;
    }
  }
  return mejorPar ? { productos: mejorPar, total: mejorSuma } : null;
}

module.exports = {
  normalizarCiudad,
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  primeraVenta,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  totalVendidoInst,
  ventaMayorInst,
  totalPorCiudadInst,
  primeraVentaInst,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  clientesRecurrentes,
  clientesRecurrentesSet,
  comprasPorCliente,
  comboRegaloBruta,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano
};