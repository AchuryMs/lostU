import { useCallback, useEffect, useState } from 'react'
import { consultarPorBloque } from './api'
import { BLOQUES } from './config'

// Carga los reportes de todos los bloques una sola vez y los comparte entre los paneles.
export default function useReportes() {
  const [reportes, setReportes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [bloquesConError, setBloquesConError] = useState([])

  const cargar = useCallback(async () => {
    setCargando(true)
    setError('')
    const res = await Promise.allSettled(BLOQUES.map((b) => consultarPorBloque(b)))
    const todos = []
    const fallos = []
    res.forEach((r, i) => (r.status === 'fulfilled' ? todos.push(...r.value) : fallos.push(BLOQUES[i])))
    if (fallos.length === BLOQUES.length) setError('No se pudo consultar la API.')
    setBloquesConError(fallos)
    setReportes(todos)
    setCargando(false)
  }, [])

  useEffect(() => { cargar() }, [cargar])

  return { reportes, cargando, error, bloquesConError, recargar: cargar }
}

export function calcularInsights(reportes) {
  const perdidos = reportes.filter((r) => r.tipo_reporte === 'Perdido')
  const encontrados = reportes.filter((r) => r.tipo_reporte === 'Encontrado')
  const activos = perdidos.filter((r) => r.estado === 'Activo').length
  const entregados = reportes.filter((r) => r.estado === 'Entregado').length

  const porBloque = BLOQUES.map((b) => ({
    bloque: b,
    perdidos: perdidos.filter((r) => r.bloque === b).length,
    encontrados: encontrados.filter((r) => r.bloque === b).length,
  }))
  const critico = [...porBloque].sort((a, b) => b.perdidos - a.perdidos)[0]

  const conteo = {}
  perdidos.forEach((r) => { conteo[r.categoria || 'Otros'] = (conteo[r.categoria || 'Otros'] || 0) + 1 })
  const categoriaTop = Object.entries(conteo).sort((a, b) => b[1] - a[1])[0]

  return {
    total: reportes.length,
    perdidos: perdidos.length,
    encontrados: encontrados.length,
    activos,
    entregados,
    recuperacion: perdidos.length ? Math.round((entregados / perdidos.length) * 100) : 0,
    porBloque,
    critico: critico && critico.perdidos > 0 ? critico : null,
    porcentajeCritico: critico && perdidos.length ? Math.round((critico.perdidos / perdidos.length) * 100) : 0,
    categoriaTop: categoriaTop ? { nombre: categoriaTop[0], cantidad: categoriaTop[1] } : null,
  }
}
