# Bot Menu Monorepo (Next.js + Go)

Monorepo estructurado con dos servicios independientes listos para desplegarse en **Railway**, con soporte para **una sola URL (dominio unificado)**.

---

## 🌐 Configuración de Dominio Único (`botmenu.site`)

Gracias a los **Next.js Rewrites** configurados en `next.config.js`, puedes usar **una sola URL** (`botmenu.site`) para toda tu aplicación:
- `https://botmenu.site/` -> Carga el Frontend (Next.js).
- `https://botmenu.site/api/...` -> Redirige automáticamente de forma transparente al Backend de Go.

### Pasos en Railway:

1. **Servicio Backend (Go):**
   - Root Directory: `services/backend`
   - *No necesitas asignarle un dominio público.* Railway le asigna una URL interna (por ejemplo, `backend.railway.internal:8080` o la URL privada del servicio).

2. **Servicio Frontend (Next.js):**
   - Root Directory: `services/frontend`
   - Asignar tu dominio público principal: `botmenu.site`
   - En la pestaña **Variables** del Frontend, añade:
     - `BACKEND_INTERNAL_URL` = `http://<nombre-servicio-backend>.railway.internal:8080` (o la URL interna/pública de tu backend).
   - ¡Listo! Las peticiones irán a través de `botmenu.site/api/...`.

---

## 💻 Desarrollo Local con Docker Compose

```bash
docker-compose -f docker-compose.local.yml up --build
```
- Frontend (con proxy a Go): `http://localhost:3000`
- Backend directo: `http://localhost:8080`
