# Bot Menu Monorepo (Next.js + Go)

Monorepo estructurado con dos servicios independientes listos para desplegarse en **Railway** usando Docker.

## 🚀 Cómo desplegar en Railway sin errores

Railway necesita saber qué subcarpeta analizar para cada servicio. Sigue estos pasos exactos:

### 1. Configurar el Servicio Backend (Go)
1. En tu proyecto de Railway, crea un servicio conectado a este repositorio GitHub (`New Service` -> `GitHub Repo`).
2. Haz clic en el servicio, ve a la pestaña **Settings** (Configuración).
3. Busca la sección **Root Directory** y escribe: `services/backend`
4. Guarda los cambios. Railway detectará el `railway.json` y el `Dockerfile` de Go automáticamente.
5. Genera un dominio público para este servicio (ej. `backend.up.railway.app`).

### 2. Configurar el Servicio Frontend (Next.js)
1. En el mismo proyecto de Railway, añade otro servicio conectado al mismo repositorio (`New Service` -> `GitHub Repo`).
2. Haz clic en el servicio, ve a la pestaña **Settings** (Configuración).
3. En **Root Directory**, escribe: `services/frontend`
4. En la pestaña **Variables**, añade la variable de entorno:
   - `NEXT_PUBLIC_API_URL` = `https://<url-de-tu-backend-en-railway>`
5. Guarda y despliega. Railway usará el Dockerfile de Next.js.

---

## 💻 Desarrollo Local con Docker Compose

```bash
docker-compose -f docker-compose.local.yml up --build
```
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8080/api/menu`
