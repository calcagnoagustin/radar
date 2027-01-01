# Playbook del Radar — sistema de inversión de Agus

Documento vivo. Lo actualiza el chat del Radar (cripto.semillaredes.com) y Claude en las sesiones de trabajo.
Cada entrada lleva fecha. Lo que está acá manda sobre lo que diga cualquier archivo viejo.

## Principios
- Dos objetivos: ganar lo más posible sin volatilidad extrema, y practicidad (Agus no estudia el mercado todo el día).
- No casarse con nada: cualquier regla se cambia si los datos dicen otra cosa. Todo cambio importante se backtestea antes.
- Separación: el sistema cripto/inversión no se mezcla con Semilla Redes (ni nombres "semilla", ni crons).
- Ejecución: Claude hace, Agus decide. Las preguntas a Agus van solo cuando una decisión es irreversible o ambigua.
- 09/10/2026: GD35 preferido sobre AL35 por mejor protección legal (ley NY) en bonos soberanos argentinos.
- 09/10/2026: GD35 preferido sobre AL35 por mejor protección legal (ley NY) en bonos soberanos argentinos.

## Reglas duras
- 09/10/2026: NUNCA comprar vendedores de armas (fabricantes de armas y contratistas de defensa: Lockheed, RTX, General Dynamics, Northrop, etc.). Aplica a compras directas y a ETFs de sector concentrados en defensa (XLI sale del rotativo por eso). Los índices amplios (SPY, ACWI) tienen una porción chica de estas empresas; queda pendiente si se quiere ir más allá.

## Fondos
### Fondo Abundancia — rotativo (PAPER desde 09/10/2026, Binance)
- El día 1 de cada mes ordena 27 ETFs (índices, países, sectores, oro, bonos) + BTC + ETH por tendencia
  (promedio de lo que subieron en 1, 3, 6 y 12 meses) y se queda con los 5 mejores, 20% cada uno.
- Si alguno de los 5 viene en baja, ese 20% va a bonos cortos (SHY). Sol/tormenta es solo termómetro.
- Backtest 2005-2026 (sin cripto): +13% anual, peor caída −29% (SPY: +11%, −51%). 2019-2026 con BTC/ETH: +25.5%, −28%.
- Probado y descartado: sumar top-10 cripto (caídas −90%), acciones sueltas (resultado inflado por sesgo), semáforo global encima (empeora).
- Aportes de Agus: entran a caja y se reparten entre los 5 del mes.

### Fondo de Retiro — real, manual en Inviu (horizonte 20 años)
- Aporte ~USD 100/mes en pesos; la idea es subirlo con el tiempo.
- Rutina fija: 1 SPY + 1 ACWI + 1 FXI por mes. Con el resto: la recomendación del mes.
- Objetivos: núcleo global 65% · convicción 10% · acciones argentinas 12% · bonos USD 8% · oro 5%.
- Regla: el resto va a la clase más lejos de su objetivo; si una clase llegó, no se recomienda más hasta que vuelva a quedar abajo.

### Laboratorio — experimentos en PAPER (no suman al total)
- Ganesha (alts de momentum), Pescador (runners de bStocks), Pescador Chico, Faro, RS-BTC.
- Corte automático 01/12/2026: se apaga lo que no cumpla las reglas.

## Decisiones
- 09/10/2026: el Fondo pasa a rotativo; se caen las reglas duras (núcleo BTC/ETH intocable).
- 09/10/2026: panel = Total, Abundancia, Retiro (con recomendación del mes arriba) y Laboratorio (sub-panel por bot).
- 09/10/2026: disclaimer de acciones EE.UU. firmado en las subcuentas de Binance (agus@, ganesha@).
- 09/10/2026: Se mantiene la preferencia por GLD (ETF) sobre el oro físico para el Fondo de Retiro por razones de liquidez, costos operativos y practicidad en el largo plazo.

- 10/10/2026: TOTAL del panel = solo plata real: Colchón + Retiro + Binance (cuenta principal + subcuentas, menos los USDT 1.000 que pasan al Colchón). El Fondo Abundancia (paper) y los experimentos van a Laboratorio y no suman.
- 10/10/2026: Colchón: meta 6 meses de gastos (USD 23.400; gasto ~USD 3.900/mes). Separado de donde cobra (Mercado Pago) y de donde tiene deuda (Patagonia). Plan: ~70% broker FCI dólares, ~15% banco sin tarjeta, ~15% billetes. Sin Ledger.
- 10/10/2026: Retiro: meta de libertad USD 1.115.000. Mediano (nombre a confirmar): apartados por objetivo — vacaciones anuales (~USD 5.000), cabaña para alquilar, ampliar la casa; horizonte 10 años.
- Pendiente: qué hacer cuando la plata de Binance pase a ser el Fondo Abundancia en real.
- 24/10/2026: Aumento del Colchón en USD 200, total actual USD 3.553.
- 06/12/2026: Ingreso de USD 1.000 en billetes al Colchón (ahora USD 1.600 en casa, total Colchón USD 5.800).
- 06/12/2026: Ingreso de USD 1.000 en billetes al Colchón (ahora USD 1.600 en casa, total Colchón USD 5.800).
- 22/12/2026: Colchón actualizado a USD 6.441 (USD 4.841 en digital + USD 1.600 billetes).

## Ideas
- Pata de acciones por convicción (ej. OpenAI en DCA cuando salga a bolsa).
- Pasar cripto a hardware wallet y acciones a broker cuando el monto lo justifique.
- Oro físico (lingotes chicos).
- 09/10/2026: Oro físico (lingotes chicos) sigue como posibilidad a futuro, pero hoy priorizamos GLD en Inviu por practicidad y liquidez.
- 25/12/2026: IonQ (IONQ): evaluar como candidata para el fondo de riesgo (Interactive Brokers) por ser una empresa de hardware de cómputo cuántico en etapa temprana.
- 01/01/2027: IonQ (IONQ): evaluar como candidata para el fondo de riesgo (Interactive Brokers) por ser una empresa de hardware de cómputo cuántico en etapa temprana.

## Preguntas abiertas
- ¿Cuándo pasa el Fondo Abundancia a real y con cuánto?

## 20/10/2026 - Regla nueva del Retiro (decidida por Agus con backtest)
- Compra fija mensual: 1 SPY + 1 QQQ + 1 GLD; 1 ACWI mes por medio (meses pares). FXI frenado.
- Convicción: Google o Meta en vez de ARKK. Argentina y bonos: congelados (no vender, no sumar).
- Rebalanceo una vez por año, el 2 de enero. Modelo de referencia (Laboratorio "Retiro Lab"): SPY 55 / QQQ 25 / GLD 10 / ACWI 10.
- Al registrar una compra, anotar el aporte del día en retiro/historial.json (campo aporte) para que el resultado del año quede bien.
