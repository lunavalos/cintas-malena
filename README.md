# Cintas Malena — Sitio Web Desacoplado (Next.js + Payload CMS)

Sitio web corporativo de **Cintas Malena S.A. de C.V.** desarrollado con arquitectura desacoplada en dos aplicaciones independientes:

```text
Cintas Malena/
├── frontend/    # Next.js 15 (App Router) + Tailwind CSS v4 + Framer Motion
├── backend/     # Payload CMS v3 (Blog dinámico con bloques y Live Preview)
├── .gitignore
└── README.md
```

## Arquitectura y Funcionalidades

### Frontend (`frontend/`)
- **Identidad visual oficial:** Paleta **Rojo Malena (`#EA1F22`)**, **Rojo Cinta (`#B8211F`)**, **Negro (`#000000`)**, **Blanco (`#FFFFFF`)** y **Gris Plata (`#C4BDBA`)**, con tipografía **Outfit** y logotipos oficiales en `frontend/public/brand/`.
- **Páginas estáticas:**
  - `/` — Inicio (Hero con video y palabra rotativa por sector, transición animada de rollo de cinta desenrollándose, Nosotros, selector interactivo de los 5 sectores industriales, catálogo destacado y calidad).
  - `/nosotros` — Historia, filosofía a la medida y banner CTA con verbo rotativo.
  - `/productos` — Catálogo interactivo filtrable con los 20 tipos de cintas, muestras reales y 10 aplicaciones principales.
  - `/contacto` — Datos de planta Puebla, teléfonos, WhatsApp, horarios, formas de pago, mapa y formulario de cotización.
- **Sección dinámica (conectada a Payload CMS):**
  - `/blog` y `/blog/[slug]` — Artículos dinámicos con renderizador de bloques (`BlockRenderer`) y **Live Preview en tiempo real** (`@payloadcms/live-preview-react`).

### Backend (`backend/`)
- **Payload CMS v3** con **PostgreSQL** (`@payloadcms/db-postgres`) y editor Lexical.
- **Colecciones:** `Artículos del Blog`, `Multimedia`, `Categorías`, `Usuarios`.
- **Bloques Dinámicos de Contenido:**
  1. Texto Enriquecido
  2. Sección de Imagen y Texto
  3. Llamado a la Acción (CTA)
  4. Características (Features)
  5. Preguntas Frecuentes (FAQ)
- **Live Preview + Borradores con autoguardado** conectado a `http://localhost:3000/blog/[slug]?preview=true`.

## Configuración e Instalación Local

### 1. Variables de entorno
Copia los archivos de ejemplo en cada carpeta:

```bash
# En backend/
cp .env.example .env

# En frontend/
cp .env.example .env.local
```

### 2. Backend (Payload CMS — Puerto 3001)
Asegúrate de tener una base de datos **PostgreSQL** corriendo (en local o creada desde **Coolify**) y configura `DATABASE_URI` en `backend/.env`.

```bash
cd backend
npm install --legacy-peer-deps
npm run seed    # Opcional: carga categorías y artículos iniciales con bloques dinámicos
npm run dev
```
- Panel administrativo en el frontend (recomendado para el cliente): `http://localhost:3000/admin`
- Panel nativo de Payload: `http://localhost:3001/admin`
- API REST del blog: `http://localhost:3001/api/posts`

### 3. Frontend (Next.js — Puerto 3000)
```bash
cd frontend
npm install
npm run dev
```
- Sitio web: `http://localhost:3000`
