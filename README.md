# Bot Menu Monorepo (Next.js + Go)

Monorepo estructurado con dos servicios independientes listos para desplegarse en **Railway**:
1. **Frontend**: Next.js (TypeScript) ubicado en `services/frontend/`
2. **Backend**: Go REST API ubicado en `services/backend/`

---

## 🚀 Despliegue en Railway

Railway permite desplegar múltiples servicios desde un mismo repositorio de GitHub creando dos servicios separados y apuntando cada uno a su respectiva carpeta raíz (`Root Directory`):

### 1. Desplegar el Backend (Go)
1. En Railway, crea un nuevo servicio conectado a este repositorio (`New Service` -> `GitHub Repo`).
2. Ve a las **Settings** del servicio.
3. En **Root Directory**, configura: `services/backend`.
4. Railway detectará automáticamente el `Dockerfile` y desplegará la API Go.
5. Asigna un dominio público o variable interna (ej. `BACKEND_URL`).

### 2. Desplegar el Frontend (Next.js)
1. En el mismo proyecto de Railway, añade otro servicio desde el mismo repositorio GitHub (`New Service` -> `GitHub Repo`).
2. Ve a las **Settings** del servicio.
3. En **Root Directory**, configura: `services/frontend`.
4. Añade la variable de entorno **`NEXT_PUBLIC_API_URL`** apuntando a la URL pública del servicio Backend de Go.
5. Railway compilará y desplegará la aplicación Next.js.

---

## 💻 Desarrollo Local con Docker Compose

Para probar ambos servicios localmente en tu máquina:

```bash
docker-compose -f docker-compose.local.yml up --build
```

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080/api/menu`
