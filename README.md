# LostU · Frontend

Interfaz web de **LostU**, la plataforma de objetos perdidos y encontrados de la Universidad El Bosque.
Proyecto del curso Cloud Computing y Arquitectura Serverless.

Hecha con React + Vite y publicada en **Azure Static Web Apps (plan Free)**. Consume la API de
Azure Functions (`func-lostu-dev-ueb01`), que guarda los reportes en Azure Cosmos DB.

## Funcionalidades

La interfaz es un tablero con una franja de indicadores y tres paneles:

| Elemento | Qué hace | Endpoint |
|---|---|---|
| Estado de la API | Indicador en la barra superior | `GET /api/health` |
| Insights | Reportes totales, perdidos activos, encontrados y tasa de recuperación | `GET /api/consultar` |
| 01 · Búsqueda | Busca por texto y filtra por tipo, bloque y categoría | `GET /api/consultar?bloque=` |
| 02 · Reporte | Registra un objeto perdido o encontrado | `POST /api/reportes` |
| 03 · Mapa de calor | Plano a trazos del campus Usaquén (bloques A a N) sombreado según las pérdidas; bloque crítico, categoría más perdida y top 3 | `GET /api/consultar` |

Los reportes de todos los bloques se cargan una vez (`src/lib/useReportes.js`) y los tres paneles
trabajan sobre esos datos; después de registrar un reporte se recargan.

## Ejecutar en local

```bash
npm install
cp .env.example .env.local   # y completar las claves
npm run dev
```

Variables (archivo `.env.local`, nunca se sube al repositorio):

| Variable | Descripción |
|---|---|
| `VITE_API_BASE` | URL de la Function App terminada en `/api` |
| `VITE_KEY_CONSULTAR` | Clave de la función ConsultarObjetos |
| `VITE_KEY_REGISTRAR` | Clave de la función RegistrarObjeto |
| `VITE_BLOQUES` | Bloques del campus separados por coma |

## Despliegue en Azure Static Web Apps

1. Crear la Static Web App (plan **Free**) en `rg-lostu-dev` conectada a este repositorio, rama `main`.
   - Build preset: **React** · App location: `/` · Api location: *(vacío)* · Output location: `dist`
2. En GitHub, *Settings → Secrets and variables → Actions*, crear los secretos
   `VITE_API_BASE`, `VITE_KEY_CONSULTAR`, `VITE_KEY_REGISTRAR` y `VITE_BLOQUES`.
3. En el workflow que genera Azure (`.github/workflows/azure-static-web-apps-*.yml`), agregar al paso
   `Build And Deploy`:

   ```yaml
   env:
     VITE_API_BASE: ${{ secrets.VITE_API_BASE }}
     VITE_KEY_CONSULTAR: ${{ secrets.VITE_KEY_CONSULTAR }}
     VITE_KEY_REGISTRAR: ${{ secrets.VITE_KEY_REGISTRAR }}
     VITE_BLOQUES: ${{ secrets.VITE_BLOQUES }}
   ```

4. Agregar la URL de la Static Web App al CORS de la Function App:

   ```bash
   az functionapp cors add -g rg-lostu-dev -n func-lostu-dev-ueb01 \
     --allowed-origins https://<nombre>.azurestaticapps.net
   ```

## Limitaciones conocidas (MVP)

- Las claves de función viajan en el navegador, así que no son secretas para quien inspeccione la página.
  Antes de un uso real se debe agregar autenticación de usuarios.
- Las fotografías están en un contenedor privado; la interfaz muestra si el reporte tiene foto, pero
  para verla la API debe devolver una URL SAS temporal.
- El mapa de calor se calcula en el navegador consultando cada bloque; con más datos conviene un
  endpoint de agregación en el backend.
