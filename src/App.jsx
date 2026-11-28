import { useMemo, useState } from 'react'
import EstadoApi from './components/EstadoApi.jsx'
import Consultar from './components/Consultar.jsx'
import Reportar from './components/Reportar.jsx'
import MapaCalor from './components/MapaCalor.jsx'
import Insights from './components/Insights.jsx'
import { Flecha, Inicio, Lupa, Mas, Mapa } from './components/Iconos.jsx'
import useReportes, { calcularInsights } from './lib/useReportes'

const ir = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

export default function App() {
  const { reportes, cargando, error, recargar } = useReportes()
  const insights = useMemo(() => calcularInsights(reportes), [reportes])
  const [clave, setClave] = useState(0)          // fuerza a reiniciar los filtros al elegir un bloque
  const [bloqueInicial, setBloqueInicial] = useState('')

  const verBloque = (b) => { setBloqueInicial(b); setClave((k) => k + 1); ir('buscar') }

  return (
    <div className="pagina">
      <div className="marco">
        <aside className="riel" aria-label="Accesos rápidos">
          <button className="activo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} title="Inicio"><Inicio /></button>
          <button onClick={() => ir('buscar')} title="Búsqueda"><Lupa /></button>
          <button onClick={() => ir('reportar')} title="Reportar"><Mas /></button>
          <button onClick={() => ir('mapa')} title="Mapa de calor"><Mapa /></button>
        </aside>

        <div className="principal">
          <header className="barra">
            <div className="marca">
              <span className="monograma">LU</span>
              <span className="nombre-marca">L O S T U</span>
            </div>
            <nav className="nav-pildora">
              <button className="activo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Tablero</button>
              <button onClick={() => ir('buscar')}>Búsqueda</button>
              <button onClick={() => ir('reportar')}>Reportar</button>
              <button onClick={() => ir('mapa')}>Mapa de calor</button>
            </nav>
            <div className="barra-derecha">
              <EstadoApi />
              <button className="btn-oscuro pequeno" onClick={() => ir('reportar')}>
                <span>Reportar objeto</span><span className="circulo"><Flecha /></span>
              </button>
            </div>
          </header>

          <section className="hero">
            <div>
              <p className="ruta">Perdidos — Encontrados — Entregados</p>
              <h1>Lo que se pierde, <em>se encuentra</em></h1>
              <p className="bajada">Un solo lugar para reportar, buscar y recuperar objetos en el campus de la Universidad El Bosque.</p>
            </div>
            <Insights insights={insights} cargando={cargando} />
          </section>

          <main className="tablero">
            <Consultar key={clave} reportes={reportes} cargando={cargando} error={error} onRecargar={recargar} bloqueInicial={bloqueInicial} />
            <Reportar onRegistrado={recargar} />
            <MapaCalor insights={insights} cargando={cargando} onVerBloque={verBloque} />
          </main>

          <footer className="pie">LostU · Azure Static Web Apps · Azure Functions · Cosmos DB</footer>
        </div>
      </div>
    </div>
  )
}
