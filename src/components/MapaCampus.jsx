// Plano esquemático del campus Usaquén de la Universidad El Bosque, dibujado a trazos.
// Las coordenadas siguen el mapa oficial (el norte queda a la izquierda).
// Cada bloque se sombrea según el nivel de pérdidas que recibe por props.

export const EDIFICIOS = {
  A: { puntos: '440,158 458,158 458,170 466,170 466,318 440,318', etiqueta: [453, 240] },
  B: { puntos: '497,190 531,196 508,300 533,309 531,346 474,346 478,298', etiqueta: [503, 272] },
  C: { puntos: '373,145 391,145 391,214 410,214 410,246 375,246', etiqueta: [392, 231] },
  D: { puntos: '541,396 572,396 572,388 600,388 600,396 630,396 630,461 560,461 560,441 541,441', etiqueta: [593, 428] },
  E: { puntos: '376,250 398,250 398,331 376,331', etiqueta: [387, 268] },
  F: { puntos: '252,392 285,392 285,414 298,430 298,505 250,505 250,430', etiqueta: [274, 486] },
  G: { puntos: '222,365 243,365 243,393 222,393', etiqueta: [232, 377] },
  H: { puntos: '393,156 431,156 431,212 393,212', etiqueta: [411, 183] },
  I: { puntos: '537,160 553,160 553,331 537,331', etiqueta: [545, 293] },
  J: { puntos: '473,178 495,178 495,240 473,240', etiqueta: [484, 209] },
  K: { puntos: '466,265 479,265 479,291 466,291', etiqueta: [472, 278] },
  L: { puntos: '540,333 630,333 630,340 655,340 655,386 540,386', etiqueta: [583, 360] },
  M: { puntos: '485,433 556,433 556,447 606,447 606,516 485,516', etiqueta: [505, 482] },
  N: { puntos: '358,250 375,250 375,326 358,326', etiqueta: [366, 312] },
}

// Elementos de contexto (sin datos): perímetro, vías, canchas y edificios vecinos.
function Contexto() {
  return (
    <g className="contexto">
      <defs>
        <pattern id="rayado" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" />
        </pattern>
      </defs>
      {/* Vías */}
      <path className="via" d="M118 120 L700 120" />
      <path className="via" d="M118 548 L700 548" />
      <path className="via" d="M158 130 L118 330" />
      <path className="via" d="M640 270 L700 270 M630 400 L700 400" />
      <text className="rotulo-via" x="560" y="114">Cra. 7B Bis</text>
      <text className="rotulo-via" x="300" y="562">Av. Cra. 9na</text>
      <text className="rotulo-via" x="128" y="205" transform="rotate(-78 128 205)">Av. Calle 134</text>
      <text className="rotulo-via" x="642" y="264">Av. Calle 129</text>

      {/* Perímetro del campus */}
      <path className="perimetro" d="M128 375 L178 220 L240 150 L360 140 L470 132 L556 132 L556 330 L656 330 L656 390 L632 390 L632 470 L606 470 L606 520 L238 510 L238 375 Z" />

      {/* Clínica y Edificio El Bosque (referencia) */}
      <path className="vecino" d="M200 195 L265 175 L330 200 L345 255 L320 320 L270 335 L215 310 L195 255 Z" />
      <text className="rotulo" x="270" y="250">Clínica</text>
      <rect className="vecino" x="132" y="420" width="104" height="86" rx="3" />
      <text className="rotulo" x="184" y="467">Edificio</text>
      <text className="rotulo" x="184" y="478">El Bosque</text>

      {/* Auditorio principal */}
      <rect className="vecino" x="476" y="134" width="78" height="24" />
      <text className="rotulo" x="515" y="149">Auditorio</text>

      {/* Canchas y parqueadero */}
      <rect className="cancha" x="384" y="345" width="44" height="50" rx="2" />
      <rect className="cancha" x="432" y="355" width="56" height="36" rx="2" />
      <line className="cancha-linea" x1="406" y1="345" x2="406" y2="395" />
      <line className="cancha-linea" x1="460" y1="355" x2="460" y2="391" />
      <rect className="parqueo" x="306" y="430" width="160" height="70" fill="url(#rayado)" />
      <text className="rotulo" x="386" y="468">Parqueadero</text>

      {/* Norte */}
      <g transform="translate(150 140)">
        <path className="norte" d="M0 0 L14 -8 L14 8 Z" />
        <text className="rotulo norte-txt" x="22" y="4">N</text>
      </g>
    </g>
  )
}

export default function MapaCampus({ niveles, datos, seleccionado, onSeleccionar }) {
  return (
    <svg className="campus" viewBox="112 104 596 470" role="img" aria-label="Mapa de calor del campus por bloque">
      <Contexto />
      {Object.entries(EDIFICIOS).map(([letra, e]) => {
        const nombre = `Bloque ${letra}`
        const d = datos[nombre] || { perdidos: 0, encontrados: 0 }
        return (
          <g
            key={letra}
            className={`edificio nivel-${niveles[nombre] || 0}${seleccionado === nombre ? ' seleccionado' : ''}`}
            onClick={() => onSeleccionar?.(nombre)}
            tabIndex={0}
            onKeyDown={(ev) => (ev.key === 'Enter' || ev.key === ' ') && onSeleccionar?.(nombre)}
          >
            <title>{`${nombre}: ${d.perdidos} perdidos · ${d.encontrados} encontrados`}</title>
            <polygon points={e.puntos} />
            <circle cx={e.etiqueta[0]} cy={e.etiqueta[1]} r="8.5" />
            <text x={e.etiqueta[0]} y={e.etiqueta[1] + 3.5}>{letra}</text>
          </g>
        )
      })}
    </svg>
  )
}
