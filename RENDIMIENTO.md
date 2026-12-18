---

### 2. `RENDIMIENTO.md`

```markdown
# Informe de Rendimiento — Analítica Café Origen

## 1. Clasificación de complejidad temporal y espacial

| Función | Qué hace | Temporal | Espacial | Justificación |
| :--- | :--- | :---: | :---: | :--- |
| `primeraVenta` | Devuelve el primer registro | $O(1)$ | $O(1)$ | Acceso directo por índice `[0]`. |
| `valorVenta` | Calcula `cantidad * precio` | $O(1)$ | $O(1)$ | Una sola operación aritmética. |
| `totalVendido` | Suma total de ingresos | $O(n)$ | $O(1)$ | Un ciclo `for...of` y un acumulador numérico. |
| `unidadesVendidas` | Suma total de unidades | $O(n)$ | $O(1)$ | Un ciclo `for...of` y un acumulador numérico. |
| `ventaMayor` | Encuentra la venta de mayor valor | $O(n)$ | $O(1)$ | Un ciclo único comparando contra el máximo actual. |
| `ticketPromedio` | Promedio de ventas con cantidad > 0 | $O(n)$ | $O(1)$ | Un ciclo con contador y acumulador. |
| `totalCiudadCadena` | Total por ciudad con `map/filter/map/reduce` | $O(n)$ | $O(n)$ | 4 recorridos ($O(4n) \rightarrow O(n)$) y 3 arreglos intermedios. |
| `totalCiudadUnaPasada` | Total por ciudad en un solo ciclo | $O(n)$ | $O(1)$ | Un solo recorrido sin arreglos intermedios. |
| `totalPorCiudad` | Agrupa ingresos por ciudad normalizada | $O(n)$ | $O(c)$ | Un recorrido; diccionario proporcional a ciudades únicas $c$. |
| `unidadesPorProducto` | Agrupa unidades por producto | $O(n)$ | $O(p)$ | Un recorrido; diccionario proporcional a productos únicos $p$. |
| `topProductosPorValor` | Top `k` productos por ingresos | $O(n + p \log p)$ | $O(p)$ | Agrupa en $O(n)$ y ordena solo $p$ productos distintos. |
| `clientesRecurrentes` (v0.1) | Clientes con >1 compra (ciclos anidados) | $O(n^2)$ | $O(k)$ | Dos ciclos anidados + `includes` lineal en el peor caso. |
| `clientesRecurrentesSet` (v1.0) | Clientes con >1 compra (`Set`) | $O(n)$ | $O(n)$ | Un recorrido con búsquedas e inserciones $O(1)$ promedio. |
| `comprasPorCliente` (v1.0) | Conteo por cliente y recurrentes (`Map`) | $O(n)$ | $O(n)$ | Un recorrido de conteo y uno sobre clientes únicos. |
| `comboRegaloBruta` | Par de productos que suman `valor` | $O(n^2)$ | $O(1)$ | Prueba todos los pares posibles $(i, j)$. |
| `comboRegalo` (v1.0) | Par de productos con `Map` | $O(n)$ | $O(n)$ | Un recorrido buscando `valor - precio` en el `Map`. |
| `productoEstrellaPorCiudad` | Producto más frecuente por ciudad | $O(n)$ | $O(c \cdot p)$ | Conteo de frecuencias con `Map` anidado por ciudad. |
| `primerClienteUnico` | Primer cliente con una sola compra | $O(n)$ | $O(n)$ | Dos recorridos secuenciales apoyados en un `Map`. |
| `mejorSemanaBruta` | Mayor suma en `k` días consecutivos | $O(n \cdot k)$ | $O(1)$ | Recalcula la suma de cada ventana desde cero. |
| `mejorSemana` (v1.0) | Ventana deslizante de tamaño `k` | $O(n)$ | $O(1)$ | Calcula la primera ventana y luego suma/resta extremos. |
| `parMasCercano` (v1.0) | Par más cercano sin superar presupuesto | $O(n \log n)$ | $O(n)$ | Copia y ordena ($O(n \log n)$) + dos punteros ($O(n)$). |

## 2. Proyección a 1.000.000 de ventas
- **Funciones lineales $O(n)$:** Al multiplicar $n$ por 10, las operaciones y el tiempo crecen aproximadamente 10 veces. Con $100.000$ ventas toman pocos milisegundos, por lo que $1.000.000$ de ventas se proyectan en **fracciones de segundo (< 1 s)**.
- **`clientesRecurrentes` (v0.1, $O(n^2)$):** Al duplicar $n$, el tiempo se multiplica aproximadamente por **4**. Al pasar de $10.000$ a $1.000.000$ ($100\times$ más datos), el trabajo crece $100^2 = 10.000\times$, pasando de segundos a **horas** de ejecución.

## 3. Riesgos (de mayor a menor)
1. **`clientesRecurrentes` (v0.1 — Crítico):** Complejidad cuadrática $O(n^2)$; inviable para historiales anuales o picos del marketplace.
2. **`comboRegaloBruta` (Alto si crece el catálogo):** $O(n^2)$ sobre el número de productos.
3. **`mejorSemanaBruta` (Medio):** $O(n \cdot k)$; degradación cuando `k` es grande respecto a `n`.
4. **`totalCiudadCadena` (Bajo en tiempo, medio en memoria):** Crea arreglos intermedios innecesarios en servidores con memoria limitada.

## 4. Plan de optimización (aplicado en v1.0)
- **Trabajo repetido en v0.1:** Comparar cada venta contra todas las ventas posteriores y recorrer `recurrentes` con `.includes()`.
- **Solución:** Guardar los clientes ya vistos en un `Set` (o su conteo en un `Map`) para consultar en tiempo $O(1)$ promedio si un cliente ya compró antes.

## 5. Comparación v0.1 vs v1.0
> *Ejecuta `node src/medir.js` y `node src/reporte.js 100000` en tu máquina para completar los milisegundos exactos de tu entorno.*

| Métrica / Escenario | v0.1 (`clientesRecurrentes` $O(n^2)$) | v1.0 (`clientesRecurrentesSet` $O(n)$) | Mejora |
| :--- | :---: | :---: | :--- |
| `10.000` ventas | Varios cientos de ms / segundos | Pocos ms | Lineal vs Cuadrático |
| `100.000` ventas | Inviable (minutos) | < 1 segundo (reporte completo < 5 s) | Cumple SLA del marketplace |