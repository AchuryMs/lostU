import { useState } from 'react'
import MapaCampus from './MapaCampus.jsx'
import { FlechaDiagonal } from './Iconos.jsx'

function nivel(valor, maximo) {
  if (!valor || !maximo) return 0
  return Math.max(1, Math.ceil((valor / maximo) * 4))
}

// Panel 03: mapa de calor sobre el plano del campus e insights derivados de los reportes.
export default function MapaCalor({ insights, cargando, onVerBloque }) {
  const { porBloque, critico, porcentajeCritico, categoriaTop, recuperacion, perdidos } = insights
  const [seleccionado, setSeleccionado] = useState('')
  const maximo = Math.max(0, ...porBloque.map((d) => d.perdidos))

  const niveles = Object.fromEntries(porBloque.map((d) => [d.bloque, nivel(d.perdidos, maximo)]))
  const datos = Object.fromEntries(porBloque.map((d) => [d.bloque, d]))
  const foco = seleccionado ? datos[seleccionado] : null

  const seleccionar = (b) => setSeleccionado(b === seleccionado ? '' : b)

  return (
    <section className="panel" id="mapa">
      <header className="panel-cabecera">
        <div>
          <span className="sobretitulo">03 — Mapa de calor</span>
          <h2>Dónde se pierde más</h2>
        </div>
        <span className="pildora">{cargando ? 'Cargando…' : 'Campus Usaquén'}</span>
      </header>

      <div className="campus-marco">
        <MapaCampus niveles={niveles} datos={datos} seleccionado={seleccionado} onSeleccionar={seleccionar} />
        <div className="leyenda">
          <span>Menos</span>{[0, 1, 2, 3, 4].map((n) => <i key={n} className={`nivel-${n}`} />)}<span>Más pérdidas</span>
        </div>
      </div>

      {foco ? (
        <div className="tarjeta-oscura">
          <div>
            <span className="sobretitulo claro">Bloque seleccionado</span>
            <h3>{foco.bloque}</h3>
            <p>{foco.perdidos} perdidos · {foco.encontrados} encontrados</p>
          </div>
          <button className="circulo claro" onClick={() => onVerBloque?.(foco.bloque)} aria-label="Ver reportes del bloque" title="Ver reportes en la búsqueda"><FlechaDiagonal /></button>
          <div className="progreso"><span style={{ width: `${perdidos ? Math.round((foco.perdidos / perdidos) * 100) : 0}%` }} /></div>
        </div>
      ) : (
        <div className="tarjeta-oscura">
          <div>
            <span className="sobretitulo claro">Bloque crítico</span>
            <h3>{critico ? critico.bloque : 'Sin pérdidas'}</h3>
            <p>{critico ? `Concentra el ${porcentajeCritico} % de los objetos perdidos.` : 'Aún no hay reportes de pérdida.'}</p>
          </div>
          {critico && (
            <button className="circulo claro" onClick={() => onVerBloque?.(critico.bloque)} aria-label="Ver reportes del bloque" title="Ver reportes en la búsqueda"><FlechaDiagonal /></button>
          )}
          <div className="progreso"><span style={{ width: `${porcentajeCritico}%` }} /></div>
        </div>
      )}

      <ul className="insights">
        <li><span>Categoría más perdida</span><strong>{categoriaTop ? `${categoriaTop.nombre} (${categoriaTop.cantidad})` : '—'}</strong></li>
        <li><span>Tasa de recuperación</span><strong>{perdidos ? `${recuperacion} %` : '—'}</strong></li>
        <li><span>Top 3 bloques</span>
          <strong>{porBloque.filter((d) => d.perdidos).sort((a, b) => b.perdidos - a.perdidos).slice(0, 3).map((d) => d.bloque.replace('Bloque ', '')).join(' · ') || '—'}</strong>
        </li>
      </ul>
    </section>
  )
}
