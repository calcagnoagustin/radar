# Portfolio Visión — criterio de diseño acordado con ChatGPT (25/12/2026)

Pedido de Agus: diseñar siempre con escasez de tiempo y ganas de leer rápido, como noticias; bien visual y siempre ampliable.
La capa que aplica esto es `docs/diseno3.js` (se carga al final; no toca datos ni la lógica de los otros scripts).

## Jerarquías fijas (las definió Agus)
- Menú principal: **Portfolio** (antes "Real") / **Gastos** / **Perspectiva**. Por fuera: moneda, Monitor, Playbook, Simulaciones.
- En Portfolio, lo primero y más destacado es siempre el Colchón.
- Gastos se abre adentro de la app; el link aparte sigue vivo en `/finanzas/`.
- Portfolio, Gastos y Perspectiva comparten colores, letras y tamaños (tokens de `brand/tokens.css`).

## Tres niveles de lectura (390 px)
| Nivel | Tamaño / peso | Uso |
|---|---|---|
| 1. De un golpe de ojo | 38–42 px / 700 | la plata principal |
| 2. Escaneo | 19–23 px / 600–700 | secciones, bolsillos, resultados |
| 3. Detalle | 14–15 px / 400–500 | explicaciones; se abre al tocar |

Space Grotesk en la interfaz; IBM Plex Mono solo en cifras. Texto apagado `#8FA094`, nunca menos de 14 px.
Padding de pantalla 16 px, 20 px entre secciones, radio 18 (protagonista) / 14 (módulos) / 12 (bolsillos).

## Portfolio
1. Colchón: tarjeta sola, borde y franja dorada `#E8C36A`, importe 42 px, "x meses cubiertos", barra de 10 px con las dos metas debajo.
2. Bolsillos: grilla 2×2 fuera del Colchón (Total / Retiro / Riesgo / Otros), cifra 23 px, variación 13 px.
3. Composición (dona 120 px) e Ideas en el radar (máx. 3 filas, 2 líneas).
4. "Detalle de mis fondos": acordeón compacto, filas de 60 px, sin repetir cifras grandes.
5. Al bajar, la cabecera queda solo con las tres pestañas. Chat: círculo de 48 px, 104 px libres al pie.

## Noticia ampliable (Monitor, Simulaciones, Playbook)
Una noticia = una conclusión. Cerrada: etiqueta con color **y** palabra → titular (19–22 px, máx. 2 líneas) → una línea. Se abre al tocar; una abierta por vez.
Semáforos: jade = favorable, dorado = revisar, arcilla = atención, gris = sin acción.

- **Monitor** — pregunta: ¿qué se movió de lo que sigo y conviene hacer algo? Arriba un titular dinámico ("Hay 2 movimientos para mirar"); máx. 3 noticias y "Ver todas"; debajo del titular, campo "Acción, ETF o tema…" + botón "Agregar" (44 px) para sumar algo a seguir. Sin novedades: "Todo tranquilo. Nada que hacer hoy." Si los datos están viejos: "Sin datos recientes".
- **Simulaciones** — pregunta: ¿hay algún bot yendo bien o que valga la pena activar? Arriba una conclusión global ("Ninguno listo para activar" / "Hay 1 candidato"), nunca solo el resultado. Etiquetas: "Vale la pena evaluar activación" (solo si cumple criterios definidos), "Seguir evaluando", "No activar", "Sin cambios". Siempre a la vista que es plata de mentira.
- **Playbook** — pregunta: ¿qué aprendió el bot y qué cambió? Arriba el último aprendizaje como titular, con fecha y de dónde salió; estados "Observado" / "Validado" / "Aplicado"; al abrir: regla anterior → regla nueva y la evidencia. Abajo, "Aprendizajes anteriores" (3 y "Ver todo"). Sin novedades: "Todavía no hay aprendizajes nuevos verificados."

## Pendiente de esta especificación
- Monitor: titular dinámico de movimientos y campo "Agregar algo para seguir" (necesita que el monitor guarde la lista).
- Simulaciones: conclusión global arriba y etiqueta de activación por bot.
- Playbook: "último aprendizaje" como titular y estados Observado / Validado / Aplicado.
