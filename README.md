# StockDesk — Inventario General

Aplicación web para gestionar el **inventario general de la empresa** (mobiliario, herramientas, vehículos, uniformes, papelería, seguridad, maquinaria, etc.).

Clon adaptado de [Proyecto0.1 / AssetDesk](https://github.com/ZAMJ05/Proyecto0.1) (inventario IT): misma base (dashboard, asignaciones, stock, ciclo de vida, puestos y roles), sin funciones específicas de TI (AnyDesk, laptops, etc.).

## Características

1. **Dashboard** con activos, cambios recientes, sin asignar, totales y por categoría.
2. **Ciclo de vida**: renovación (5 años) en categorías aplicables y mantenimiento preventivo cada 6 meses (vehículos, maquinaria, electrodomésticos, seguridad).
3. **Asignaciones** de activos a personal + historial.
4. **Stock / reserva** de artículos nuevos.
5. **Alta de inventario** con categoría, marca, modelo, serial, no. inventario, ubicación, estado, fechas y notas.
6. **Filtros**, búsqueda general, exportación CSV/PDF y gráficas.
7. **Puestos** para organizar al personal.
8. Persistencia en **SQLite** (Prisma).
9. Roles **ADMIN** (CRUD) y **USER** (solo consulta).

## Categorías

Mobiliario · Herramientas · Vehículo · Uniforme · Papelería · Equipo de seguridad · Electrodoméstico · Material de oficina · Maquinaria · Consumibles · Otros

## Requisitos

- Node.js 20+
- npm

## Instalación

```bash
npm install
npm run db:init
npm run dev
```

- `db:init` prepara la BD **sin borrar** datos (crea admin solo si está vacía).
- Los datos se guardan en `data/stockdesk.db`.
- **No uses `db:setup`/`db:seed` en el día a día**: reinician la BD demo.

Si ves `Environment variable not found: DATABASE_URL`:

```bash
npm run env:init
npm run db:init
```

Abre [http://localhost:3001](http://localhost:3001) (el puerto **3000** lo usa el inventario IT).

### Acceso en red local (LAN)

```bash
npm run dev:lan
# o producción
npm run build && npm run start:lan
```

Desde otro equipo: `http://TU_IP:3001` (el inventario IT sigue en el puerto 3000).

En `.env` para HTTP en LAN:

```
COOKIE_SECURE="false"
```

## Acceso inicial

Las credenciales de demo se imprimen al ejecutar `npm run db:seed` / `db:setup`. Cámbialas desde **Accesos app**.

## Scripts

- `npm run dev` — desarrollo
- `npm run build` / `npm start` — producción
- `npm run db:init` — esquema sin borrar datos
- `npm run db:setup` — SOLO demo (destructivo)
- `npm run db:import` — importa JSON genéricos

### Arranque automático en Windows

Ver `scripts/windows/README.md`.

## Variables de entorno

```
DATABASE_URL="file:./dev.db"
JWT_SECRET="change-me-in-production"
COOKIE_SECURE="false"
```
