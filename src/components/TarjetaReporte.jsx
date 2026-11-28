import { Caja } from './Iconos.jsx'

export default function TarjetaReporte({ r }) {
  const perdido = r.tipo_reporte === 'Perdido'
  return (
    <li className="item">
      <span className={`item-icono ${perdido ? 'perdido' : 'encontrado'}`}><Caja /></span>
      <div className="item-cuerpo">
        <div className="item-titulo">
          <strong>{r.tipo_objeto || 'Objeto'}</strong>
          <span className={`pildora ${String(r.estado || '').toLowerCase()}`}>{r.estado || '—'}</span>
        </div>
        <p>{r.descripcion || 'Sin descripción'}</p>
        <div className="item-meta">
          <span>{perdido ? 'Perdido' : 'Encontrado'}</span>
          <span>{r.bloque}</span>
          <span>{r.categoria}</span>
          {r.fecha && <span>{r.fecha}</span>}
          {r.foto_blob && <span>Con foto</span>}
        </div>
      </div>
    </li>
  )
}
