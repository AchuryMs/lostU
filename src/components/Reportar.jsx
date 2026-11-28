import { useState } from 'react'
import { registrarReporte } from '../lib/api'
import { BLOQUES, CATEGORIAS } from '../lib/config'
import { Flecha } from './Iconos.jsx'

const hoy = () => new Date().toISOString().slice(0, 10)
const nuevoId = (tipo) =>
  `${tipo === 'Perdido' ? 'lost' : 'found'}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

const vacio = {
  tipo_reporte: 'Perdido', tipo_objeto: '', descripcion: '', categoria: CATEGORIAS[0],
  bloque: BLOQUES[0], fecha: hoy(), usuario_id: '',
}

// Panel 02: registro de un objeto perdido o encontrado (POST /api/reportes).
export default function Reportar({ onRegistrado }) {
  const [form, setForm] = useState(vacio)
  const [enviando, setEnviando] = useState(false)
  const [resultado, setResultado] = useState(null)
  const cambiar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value })

  async function enviar(e) {
    e.preventDefault()
    setEnviando(true)
    setResultado(null)
    const reporte = { ...form, id: nuevoId(form.tipo_reporte), estado: form.tipo_reporte === 'Perdido' ? 'Activo' : 'Encontrado' }
    try {
      const r = await registrarReporte(reporte)
      setResultado({ ok: true, texto: `Reporte registrado · ${r?.id || reporte.id}` })
      setForm({ ...vacio, bloque: form.bloque })
      onRegistrado?.()
    } catch (err) {
      setResultado({ ok: false, texto: `No se pudo registrar: ${err.message}` })
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="panel" id="reportar">
      <header className="panel-cabecera">
        <div>
          <span className="sobretitulo">02 — Reporte</span>
          <h2>Reporta un objeto</h2>
        </div>
      </header>

      <form className="formulario" onSubmit={enviar}>
        <div className="segmentado grande" role="radiogroup" aria-label="Tipo de reporte">
          {[['Perdido', 'Lo perdí'], ['Encontrado', 'Lo encontré']].map(([v, n]) => (
            <button type="button" key={v} role="radio" aria-checked={form.tipo_reporte === v}
              className={form.tipo_reporte === v ? 'activo' : ''} onClick={() => setForm({ ...form, tipo_reporte: v })}>{n}</button>
          ))}
        </div>

        <label>Objeto
          <input required value={form.tipo_objeto} onChange={cambiar('tipo_objeto')} placeholder="Ej.: Audífonos" />
        </label>
        <label>Descripción
          <textarea required rows="3" value={form.descripcion} onChange={cambiar('descripcion')} placeholder="Color, marca, dónde lo viste…" />
        </label>
        <div className="dos">
          <label>Categoría
            <select value={form.categoria} onChange={cambiar('categoria')}>{CATEGORIAS.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
          <label>Bloque
            <select value={form.bloque} onChange={cambiar('bloque')}>{BLOQUES.map((b) => <option key={b}>{b}</option>)}</select>
          </label>
        </div>
        <div className="dos">
          <label>Fecha
            <input type="date" required value={form.fecha} max={hoy()} onChange={cambiar('fecha')} />
          </label>
          <label>Usuario
            <input required value={form.usuario_id} onChange={cambiar('usuario_id')} placeholder="usr-001" />
          </label>
        </div>

        <button type="submit" className="btn-oscuro" disabled={enviando}>
          <span>{enviando ? 'Enviando…' : 'Registrar reporte'}</span>
          <span className="circulo"><Flecha /></span>
        </button>
        {resultado && <p className={`alerta ${resultado.ok ? 'exito' : 'error'}`}>{resultado.texto}</p>}
      </form>
    </section>
  )
}
