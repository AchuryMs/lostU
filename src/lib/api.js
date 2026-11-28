import { API_BASE, KEY_CONSULTAR, KEY_REGISTRAR } from './config'

// Las funciones usan claves de función. Se envían como parámetro ?code= para que
// las consultas GET no necesiten una solicitud previa de CORS (preflight).
function url(ruta, clave, params = {}) {
  const u = new URL(`${API_BASE}/${ruta}`)
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') u.searchParams.set(k, v)
  })
  if (clave) u.searchParams.set('code', clave)
  return u.toString()
}

async function leer(resp) {
  const texto = await resp.text()
  let datos = null
  try {
    datos = texto ? JSON.parse(texto) : null
  } catch {
    datos = texto
  }
  if (!resp.ok) {
    const msg = (datos && (datos.message || datos.error)) || `HTTP ${resp.status}`
    throw new Error(msg)
  }
  return datos
}

// Quita los campos internos que agrega Cosmos DB (_rid, _self, _etag, ...).
function limpiar(doc) {
  return Object.fromEntries(Object.entries(doc).filter(([k]) => !k.startsWith('_')))
}

export async function salud() {
  const resp = await fetch(url('health'))
  return leer(resp)
}

export async function consultarPorBloque(bloque) {
  const resp = await fetch(url('consultar', KEY_CONSULTAR, { bloque }))
  const datos = await leer(resp)
  const lista = Array.isArray(datos) ? datos : datos?.items || datos?.resultados || []
  return lista.map(limpiar)
}

export async function registrarReporte(reporte) {
  const resp = await fetch(url('reportes', KEY_REGISTRAR), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(reporte),
  })
  return leer(resp)
}

export function apiConfigurada() {
  return Boolean(API_BASE)
}
