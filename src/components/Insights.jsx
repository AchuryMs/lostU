import { Caja, Alerta, Check, Mano } from './Iconos.jsx'

// Franja de indicadores generales (inspirada en las cifras de la referencia).
export default function Insights({ insights, cargando }) {
  const v = (n) => (cargando ? '—' : n)
  const items = [
    { icono: <Caja />, valor: v(insights.total), texto: 'Reportes totales' },
    { icono: <Alerta />, valor: v(insights.activos), texto: 'Perdidos activos' },
    { icono: <Mano />, valor: v(insights.encontrados), texto: 'Objetos encontrados' },
    { icono: <Check />, valor: v(`${insights.recuperacion} %`), texto: 'Recuperados' },
  ]
  return (
    <div className="franja">
      {items.map((it) => (
        <div key={it.texto} className="franja-item">
          <span className="franja-icono">{it.icono}</span>
          <strong>{it.valor}</strong>
          <span>{it.texto}</span>
        </div>
      ))}
    </div>
  )
}
