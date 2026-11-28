// Configuración leída de las variables de entorno de Vite (archivo .env.local o secretos de GitHub).
const env = import.meta.env

export const API_BASE = (env.VITE_API_BASE || '').replace(/\/+$/, '')
export const KEY_CONSULTAR = env.VITE_KEY_CONSULTAR || ''
export const KEY_REGISTRAR = env.VITE_KEY_REGISTRAR || ''

export const BLOQUES = (env.VITE_BLOQUES || 'ABCDEFGHIJKLMN'.split('').map((l) => `Bloque ${l}`).join(','))
  .split(',')
  .map((b) => b.trim())
  .filter(Boolean)

export const CATEGORIAS = ['Documento', 'Tecnologia', 'Accesorios', 'Ropa', 'Utiles', 'Otros']
export const TIPOS_REPORTE = ['Perdido', 'Encontrado']
export const ESTADOS = ['Activo', 'Encontrado', 'Entregado']
