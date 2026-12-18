# Bitácora Técnica — Café Origen Analítica

## MiniReto 1: Diccionario de datos y casos borde

### Diccionario de datos
| Propiedad | Tipo | Significado |
| :--- | :--- | :--- |
| `id` | `number` | Identificador único consecutivo de la venta. |
| `fecha` | `string` | Fecha de la transacción en formato `YYYY-MM-DD`. |
| `cliente` | `string` | Código identificador del cliente (ej. `C01`). |
| `producto` | `string` | Nombre comercial del producto vendido. |
| `ciudad` | `string` | Ciudad donde se realizó la compra. |
| `cantidad` | `number` | Número de unidades vendidas. |
| `precio` | `number` | Precio unitario del producto en pesos colombianos (COP). |

### Casos borde detectados
1. **Inconsistencia en ciudades (id 5):** `"medellín"` aparece en minúscula mientras que en otros registros aparece `"Medellín"`. *Decisión:* Normalizar con `.trim().toLowerCase()` al comparar y capitalizar al agrupar.
2. **Cantidad igual a cero (id 8):** El registro 8 tiene `cantidad: 0` (`Origen Huila 500 g`, Cali). *Decisión:* Excluirlo del conteo de ventas válidas en `ticketPromedio` para no sesgar el promedio a la baja.
3. **Clientes repetidos:** `C01`, `C02` y `C03` aparecen en múltiples compras. *Decisión:* Mantener los registros porque representan compras distintas en fechas distintas; son útiles para medir clientes recurrentes.

---

## MiniReto 2: Pseudocódigo y trazas manuales

### Pseudocódigo de indicadores
- **`totalVendido(ventas)`:** Iniciar `total = 0`. Recorrer cada `venta` y sumar `cantidad * precio`. Retornar `total` (0 si está vacío).
- **`unidadesVendidas(ventas)`:** Iniciar `unidades = 0`. Recorrer cada `venta` y sumar `cantidad`. Retornar `unidades` (0 si está vacío).
- **`ventaMayor(ventas)`:** Si `ventas` está vacío, retornar `null`. Iniciar `mayor = ventas[0]`. Recorrer desde el índice 1; si `valorVenta(actual) > valorVenta(mayor)`, actualizar `mayor`. Retornar `mayor`.
- **`ticketPromedio(ventas)`:** Iniciar `total = 0`, `validas = 0`. Recorrer cada `venta`; si `cantidad > 0`, sumar valor y aumentar `validas`. Si `validas === 0`, retornar `0`; si no, `total / validas`.
- **`ventasPorCiudad(ventas, ciudad)`:** Normalizar `ciudad`. Iniciar `total = 0`. Recorrer y sumar `valorVenta` si coincide la ciudad normalizada.

### Trazas manuales (Muestra de 12 ventas)
- **`totalVendido`:** $84.000 + 26.000 + 95.000 + 42.000 + 135.000 + 52.000 + 120.000 + 0 + 90.000 + 168.000 + 95.000 + 78.000 = 985.000$ COP.
- **`ventaMayor`:** El máximo se actualiza en id 3 ($95.000), id 5 ($135.000) e id 10 ($168.000 — 4 × 42.000). Resultado: registro `id: 10`.

### Comportamiento con arreglo vacío `[]`
- `totalVendido([])` → `0`
- `unidadesVendidas([])` → `0`
- `ventaMayor([])` → `null`
- `ticketPromedio([])` → `0` (evita `0 / 0 = NaN`)
- `ventasPorCiudad([], "Medellín")` → `0`

---

## MiniReto 3: Las 5 preguntas sobre colecciones
- **`totalVendidoM`:** Recorro `ventas`, no filtro, transformo cada venta a su valor (`cantidad * precio`), acumulo la suma desde `0`, no agrupo.
- **`ventasPorCiudadM`:** Recorro `ventas`, filtro por ciudad normalizada, transformo a valor, acumulo la suma desde `0`, no agrupo.
- **`totalPorCiudad`:** Recorro `ventas`, no filtro, normalizo el nombre de la ciudad, acumulo el valor por clave, agrupo en un objeto diccionario.
- **`unidadesPorProducto`:** Recorro `ventas`, no filtro, no transformo, acumulo `cantidad`, agrupo por `producto`.
- **`topProductosPorValor`:** Recorro `ventas`, agrupo por producto sumando valor, transformo a arreglo con `Object.entries`, ordeno de mayor a menor sin mutar `ventas` y tomo `slice(0, k)`.

---

## MiniReto 4: Registro de depuración

### Error 1: "Bogotá aparecía dos veces"
- **Síntoma:** Al agrupar por ciudad, `"Bogotá"` y `"Bogotá "` aparecían como dos claves separadas.
- **Entrada que lo produce:** Registros con espacios al final o diferencias de mayúsculas (`"medellín"` / `"Bogotá "`).
- **Hipótesis:** No se aplicaba normalización antes de insertar la clave en el objeto acumulador.
- **Prueba realizada:** `totalPorCiudad(ventas)` sobre datos con espacios y minúsculas.
- **Causa:** Comparación literal de cadenas sin `trim()` ni `toLowerCase()`.
- **Corrección:** Se creó `normalizarCiudad(ciudad)` usando `.trim().toLowerCase()` y capitalización.

### Error 2: "El ticket promedio daba NaN en un día sin ventas"
- **Síntoma:** `ticketPromedio([])` retornaba `NaN`.
- **Entrada que lo produce:** `ventasDelDia(ventas, "2026-12-31")` (arreglo vacío).
- **Hipótesis:** División `0 / 0` cuando no hay registros válidos.
- **Prueba realizada:** Llamar `ticketPromedio([])`.
- **Causa:** Falta de guarda cuando `validas === 0`.
- **Corrección:** Retorno explícito `return validas === 0 ? 0 : total / validas;`.

---

## MiniRetos 5, 6 y 7: Predicciones, complejidad y memoria
- **Predicción MiniReto 5:** Si $n$ se multiplica por 10, `totalVendido`, `ventaMayor` y `totalPorCiudad` multiplican sus operaciones por 10 ($O(n)$), mientras que `primeraVenta` se mantiene en 1 operación ($O(1)$).
- **Traza MiniReto 6 ($n = 5$ ventas):** Los ciclos anidados hacen $\frac{n(n-1)}{2} = \frac{5 \times 4}{2} = 10$ comparaciones. Además, `recurrentes.includes()` agrega un costo oculto $O(n)$ en el peor caso.
- **Conclusión para la gerente:** La versión anterior comparaba cada venta con todas las demás una por una, como revisar manualmente toda una lista por cada factura; al crecer el historial, el trabajo se dispara de forma cuadrática.
- **MiniReto 7 (`totalCiudadCadena` vs `totalCiudadUnaPasada`):** La cadena hace 4 recorridos y crea 3 arreglos intermedios ($O(n)$ espacio), pero en tiempo $O(4n)$ se simplifica a $O(n)$ eliminando constantes. Se prioriza `totalCiudadUnaPasada` ($O(1)$ espacio) para el entorno con memoria limitada.

---

## MiniRetos 9, 10 y 11: Optimizaciones y trazas
- **Método de resolución (MiniReto 9):** Entender (devolver clientes con >1 compra), Ejemplos (datos del Día 1 → `C01, C02, C03`), Fuerza bruta ($O(n^2)$), Optimizar (`Set` / `Map` con búsquedas $O(1)$), Implementar y Probar (equivalencia verificada con `verificar.js`). Intercambio: mayor uso de memoria $O(n)$ a cambio de tiempo lineal $O(n)$.
- **Traza `comboRegalo` para $87.000 (MiniReto 10):**
  1. `Origen Nariño 250 g` ($26.000): busca $61.000 → no está. Guarda `26000`.
  2. `Origen Huila 500 g` ($42.000): busca $45.000 → no está. Guarda `42000`.
  3. `Origen Sierra 500 g` ($45.000): busca $42.000 → **¡Encontrado!** Retorna `[Origen Huila 500 g, Origen Sierra 500 g]`.
- **Ventana deslizante `mejorSemana` (MiniReto 11):**
  - Ventana 1 (días 1–7): $320+410+280+390+510+620+700 = 3.230$
  - Ventana 2 (días 2–8): $3.230 - 320 + 300 = 3.210$
  - Ventana 3 (días 3–9): $3.210 - 410 + 290 = 3.090$
  - Complejidad: $O(n)$ tiempo, $O(1)$ espacio.
- **Dos punteros `parMasCercano` para $100.000:** Ordenar cuesta $O(n \log n)$ y el barrido con punteros cuesta $O(n)$ (`izq` avanza si la suma es menor o igual al presupuesto; `der` retrocede si se pasa).

---

## MiniReto 12: Cierre de la semana
Se integraron los 12 MiniRetos en el motor **Café Origen Analítica v1.0**, logrando que `node src/reporte.js 100000` ejecute todas las métricas, agrupaciones, detección de clientes recurrentes, combos, producto estrella y análisis temporal sin ninguna función $O(n^2)$.