import { useMemo, useState } from 'react'
import { BLOQUES, CATEGORIAS } from '../lib/config'
import TarjetaReporte from './TarjetaReporte.jsx'
import { Lupa, Recargar } from './Iconos.jsx'

// Panel 01: búsqueda sobre los reportes ya cargados de todos los bloques.
export default function Consultar({ reportes, cargando, error, onRecargar, bloqueInicial = '' }) {
  const [texto, setTexto] = useState('')
  const [bloque, setBloque] = useState(bloqueInicial)
  const [tipo, setTipo] = useState('')
  const [categoria, setCategoria] = useState('')

  const visibles = useMemo(() => {
    const t = texto.trim().toLowerCase()
    return reportes.filter((r) =>
      (!bloque || r.bloque === bloque) &&
      (!tipo || r.tipo_reporte === tipo) &&
      (!categoria || r.categoria === categoria) &&
      (!t || `${r.tipo_objeto} ${r.descripcion}`.toLowerCase().includes(t)),
    )
  }, [reportes, texto, bloque, tipo, categoria])

  return (
    <section className="panel" id="buscar">
      <header className="panel-cabecera">
        <div>
          <span className="sobretitulo">01 — Búsqueda</span>
          <h2>Encuentra un objeto</h2>
        </div>
        <button className="icono-btn" onClick={onRecargar} title="Actualizar" aria-label="Actualizar"><Recargar /></button>
      </header>

      <label className="buscador">
        <Lupa />
        <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Audífonos, carnet, billetera…" />
      </label>

      <div className="segmentado" role="group" aria-label="Tipo de reporte">
        {[['', 'Todos'], ['Perdido', 'Perdidos'], ['Encontrado', 'Encontrados']].map(([v, n]) => (
          <button key={n} className={tipo === v ? 'activo' : ''} onClick={() => setTipo(v)}>{n}</button>
        ))}
      </div>

      <div className="fila-selects">
        <select value={bloque} onChange={(e) => setBloque(e.target.value)} aria-label="Bloque">
          <option value="">Bloques</option>
          {BLOQUES.map((b) => <option key={b}>{b}</option>)}
        </select>
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)} aria-label="Categoría">
          <option value="">Categorías</option>
          {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <p className="contador">{cargando ? 'Consultando…' : `${visibles.length} resultado${visibles.length === 1 ? '' : 's'}`}</p>

      <div className="panel-scroll">
        {error && <p className="alerta error">{error}</p>}
        {!cargando && !error && visibles.length === 0 && <p className="vacio">No hay reportes que coincidan.</p>}
        <ul className="lista">{visibles.map((r) => <TarjetaReporte key={r.id} r={r} />)}</ul>
      </div>
    </section>
  )
}
