# Café Origen — Motor de Analítica v1.0

Motor de analítica de ventas desarrollado en **JavaScript (Node.js)** para **Café Origen**. Permite explorar historiales de ventas, calcular indicadores clave de negocio, agrupar y ordenar por ciudad y producto, detectar clientes recurrentes en tiempo lineal, sugerir combos de regalo y encontrar la mejor semana de ventas y pares de productos ajustados a presupuesto.

## Requisitos
- **Node.js** (versión LTS)
- **Git**

## Estructura del proyecto
```text
cafe-origen-analitica/
├── src/
│   ├── datos.js       # Muestra original de 12 ventas (Día 1)
│   ├── catalogo.js    # Catálogo de productos y ventas diarias de septiembre
│   ├── analitica.js   # Funciones puras, agrupaciones, algoritmos O(n) y O(n log n)
│   ├── explorar.js    # Script de exploración inicial de datos
│   ├── verificar.js   # Pruebas de equivalencia (ciclos vs métodos, O(n²) vs O(n))
│   ├── generador.js   # Generador de n ventas sintéticas
│   ├── medir.js       # Medición de operaciones y tiempos de ejecución
│   └── reporte.js     # Reporte integral por consola (v1.0)
├── bitacora.md        # Diccionario de datos, casos borde, trazas y depuración
├── RENDIMIENTO.md     # Análisis Big O, proyecciones y comparativa v0.1 vs v1.0
└── README.md          # Documentación del producto