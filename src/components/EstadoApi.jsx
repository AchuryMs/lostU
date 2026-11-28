import { useEffect, useState } from 'react'
import { salud, apiConfigurada } from '../lib/api'

export default function EstadoApi() {
  const [estado, setEstado] = useState('cargando')

  useEffect(() => {
    if (!apiConfigurada()) { setEstado('sin-config'); return }
    salud()
      .then((r) => setEstado(r?.status === 'ok' ? 'ok' : 'error'))
      .catch(() => setEstado('error'))
  }, [])

  const textos = { cargando: 'Verificando', ok: 'API en línea', error: 'API sin respuesta', 'sin-config': 'API sin configurar' }
  return (
    <span className={`estado-api ${estado}`} title="Resultado de GET /api/health">
      <span className="punto" />{textos[estado]}
    </span>
  )
}
