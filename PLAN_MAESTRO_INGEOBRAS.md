# 🏗️ Plan Maestro - INGEOBRAS Portal de Ingeniería

## 📋 Tabla de Contenidos

1. [Descripción del Proyecto](#descripción-del-proyecto)
2. [Tecnologías Utilizadas](#tecnologías-utilizadas)
3. [Fases de Desarrollo](#fases-de-desarrollo)
4. [Estructura del Proyecto](#estructura-del-proyecto)
5. [Configuración](#configuración)
6. [Despliegue](#despliegue)
7. [Credenciales](#credenciales)
8. [Flujo de Usuario](#flujo-de-usuario)

---

## Descripción del Proyecto

Portal web corporativo para **INGEOBRAS**, empresa de ingeniería petrolera en Venezuela. El sitio transmite solidez, innovación técnica y capacidad de respuesta inmediata.

**URL en Producción:** https://ingeobras.net

---

## Tecnologías Utilizadas

| Categoría     | Tecnología                     |
| ------------- | ------------------------------ |
| Backend       | Laravel 12                     |
| Frontend      | React + Inertia.js             |
| Estilos       | Tailwind CSS + shadcn/ui       |
| Base de Datos | SQLite (desarrollo/producción) |
| Auth          | Laravel Fortify                |
| Rutas         | Wayfinder                      |

---

## Fases de Desarrollo

### Fase 1-6: Landing Page (Completadas)

**Hero Section**

- Video/imagen de fondo
- Titular bilingüe (ES/EN)
- CTA "Ver Nuestras Capacidades"

**Sección Oil & Gas**

- Métricas de presencia en sector petrolero
- Cards con hover effects

**Servicios (3 tarjetas)**

- Ingeniería Civil & Remodelaciones
- Electromecánica
- Vialidad & Movimiento de Tierra
- Modales con detalles técnicos

**Proyectos Emblemáticos**

- Grid de clientes (CANTV, PDVSA, CVG, Roraima Inn, CLARO, Pluspetrol, Baker Hughes, Halliburton, Schlumberger)
- Diseño zigzag para proyectos principales
- Cards con hover y modal de detalles

**Sección HSE**

- Seguridad Industrial ("Cero Accidentes")
- Protección ambiental
- Certificaciones

**Certificaciones**

- ISO 9001:2015
- NFPA 70E
- COVENIN 599-91
- NESC
- LOPCYMAT

---

### Fase 7-10: Páginas Institucionales (Completadas)

**Misión**

> Proporcionar soluciones integrales de ingeniería civil y electromecánica con los más altos estándares de calidad, seguridad y eficiencia.

**Visión**

> Ser la empresa de referencia en ingeniería y construcción para el sector energético venezolano.

**Valores**

1. Compromiso con la Calidad
2. Seguridad Industrial (Cero Accidentes)
3. Responsabilidad Social
4. Eficiencia Operativa
5. Cumplimiento Normativo

**Footer Expandido**

- Columna Nosotros (Misión, Visión, Valores)
- Columna Servicios
- Columna Legal (Políticas, Términos)
- Columna Contacto
- Correos institucionales por división
- Créditos: NeoBranding + @motazorrilla

---

### Fase 11: Sistema de Contacto (Completada)

**Formulario de Contacto**

- Campos: Nombre, Email, Empresa, Teléfono, Servicio (dropdown), Mensaje
- Guardado en base de datos (tabla `contacts`)
- Animación de éxito al enviar

**Datos de Contacto**

- Teléfono: Enlace WhatsApp
- Correo Gerencia: gerencia@ingeobras.net
- Correo Electromecánica: electromecanica@ingeobras.net
- Ubicación: Sector Castillito, Puerto Ordaz, Bolívar

---

### Fase 12-14: Traducciones y UI (Completadas)

**Bilingual Support (ES/EN)**

- Toggle de idioma en navbar
- Todas las secciones traducidas
- Scroll reveal animations
- Contadores animados en HSE

**SEO**

- Sitemap XML
- Meta tags Open Graph
- Twitter Cards
- Canonical URL

**Animaciones**

- Scroll reveal más agresivo (0.6s)
- Carrusel de 4 flyers (4s rotación)
- Contadores count-up en HSE
- Transiciones suaves en modales

---

### Fase 15: Backend - Sistema de Contactos (Completada)

**Base de Datos**

```sql
CREATE TABLE contacts (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    company VARCHAR(255) NULL,
    service VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
);
```

**Controlador:** `ContactController.php`

- `store()` - Guardar mensaje
- `index()` - Listar mensajes
- `markAsRead()` - Marcar como leído
- `destroy()` - Eliminar mensaje

**Rutas**

- POST `/contact`
- GET `/dashboard/contacts`
- PATCH `/dashboard/contacts/{id}/read`
- DELETE `/dashboard/contacts/{id}`

---

### Fase 16: Backend - Sistema de Usuarios (Completada)

**Base de Datos**

```sql
ALTER TABLE users ADD COLUMN role ENUM('gerente', 'user') DEFAULT 'user';
ALTER TABLE users ADD COLUMN is_approved BOOLEAN DEFAULT FALSE;
```

**Middleware:** `CheckApproved.php`

- Redirige a login si el usuario no está aprobado
- Mensaje: "Tu cuenta está pendiente de aprobación"

**Controlador:** `UserManagementController.php`

- `index()` - Listar usuarios
- `approve()` - Aprobar usuario
- `reject()` - Rechazar y eliminar usuario

**Rutas**

- GET `/dashboard/users`
- PATCH `/dashboard/users/{id}/approve`
- DELETE `/dashboard/users/{id}/reject`

**Modelo User**

```php
protected $fillable = [
    'name', 'email', 'password', 'role', 'is_approved'
];
```

---

### Fase 17: Página de Registro Exitoso (Completada)

**Página:** `/registration-success`

**Diseño**

- Fondo verde degradado
- Icono de check animado
- Mensaje: "¡Registro Exitoso! Su solicitud ha sido recibida"
- Instrucciones de espera de aprobación
- Logo INGEOBRAS
- Botones: Volver al Inicio, Ir a Iniciar Sesión

**Controlador:** `RegistrationSuccessController.php`

**Respuesta Personalizada:** `RegisterResponse.php`

- Implementa `RegisterResponseContract`
- Cierra sesión después del registro
- Redirige a `/registration-success`

---

### Fase 18: Dashboard con Sidebar (Completada)

**Layout:** `AppLayout` con sidebar en todas las páginas

**Sidebar**

- Dashboard (enlace al inicio)
- Mensajes (badge rojo si hay pendientes)
- Usuarios (badge naranja si hay pendientes)
- Sin enlaces de repositorio/documentación

**Breadcrumbs**

- Navegación clara en cada página

---

### Fase 19: Tests y Debugging (Completada)

**Tests de Registro:** `tests/Feature/Auth/RegistrationTest.php`

- ✓ Registro renderiza correctamente
- ✓ Registro redirige a página de éxito
- ✓ Usuario no aprobado por defecto
- ✓ Página de éxito carga

**Tests de Aprobación:** `tests/Feature/UserApprovalTest.php`

- ✓ Gerente puede ver lista de usuarios
- ✓ Gerente puede aprobar usuario
- ✓ Gerente puede rechazar usuario
- ✓ Usuario aprobado puede hacer login
- ✓ Usuario no aprobado no puede acceder al dashboard
- ✓ API devuelve conteos correctos

---

## Estructura del Proyecto

```
ingobras/
├── app/
│   ├── Actions/Fortify/     # CreateNewUser.php (is_approved=false)
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── ContactController.php
│   │   │   ├── RegistrationSuccessController.php
│   │   │   └── UserManagementController.php
│   │   └── Middleware/
│   │       └── CheckApproved.php
│   ├── Http/Responses/
│   │   └── RegisterResponse.php
│   └── Models/
│       ├── Contact.php
│       └── User.php
├── database/
│   ├── migrations/
│   └── seeders/
├── resources/
│   └── js/
│       ├── components/
│       │   ├── app-sidebar.tsx
│       │   └── nav-main.tsx
│       ├── layouts/
│       │   └── app-layout.tsx
│       ├── pages/
│       │   ├── auth/
│       │   │   ├── login.tsx
│       │   │   ├── register.tsx
│       │   │   └── registration-success.tsx
│       │   ├── dashboard/
│       │   │   ├── contacts.tsx
│       │   │   ├── dashboard.tsx
│       │   │   └── users.tsx
│       │   └── welcome.tsx
│       └── routes/
├── routes/
│   └── web.php
├── tests/
│   └── Feature/
│       ├── Auth/RegistrationTest.php
│       └── UserApprovalTest.php
└── public/
    ├── build/              # Assets compilados
    └── assets/img/        # Imágenes
```

---

## Configuración

### Variables de Entorno (.env)

```env
APP_NAME=Ingeobras
APP_ENV=local
APP_KEY=base64:8dIrRVPyPFj5FZvh/JAOJgsLPke8voFqTpZ5zuyShaM=
APP_DEBUG=true
APP_URL=https://ingeobras.net
ASSET_URL=https://ingeobras.net

DB_CONNECTION=sqlite

SESSION_DRIVER=file
SESSION_LIFETIME=120

CACHE_STORE=file

MAIL_MAILER=log
MAIL_FROM_ADDRESS="gerencia@ingeobras.net"
MAIL_FROM_NAME="INGEOBRAS"

QUEUE_CONNECTION=sync
FILESYSTEM_DISK=local
```

### API de Conteo (para badges)

**Endpoint:** `GET /api/dashboard/counts`

**Respuesta:**

```json
{
    "contacts": 5,
    "users": 2
}
```

---

## Despliegue

### Estado: ✅ DESPLOYADO

**URL:** https://ingeobras.net  
**Fecha:** Marzo 2026

### Solución de Problemas Comunes

| Error                   | Solución                                                    |
| ----------------------- | ----------------------------------------------------------- |
| Vite manifest not found | Eliminar carpeta `public/` extra, mover `build/` a raíz     |
| Mixed Content           | Cambiar APP_URL y ASSET_URL a HTTPS                         |
| Error 500               | Crear `database.sqlite`, verificar permisos 775 en storage/ |
| .htaccess WordPress     | Reemplazar con configuración Laravel                        |
| SQLite no existe        | Crear archivo vacío `database/database.sqlite`              |

### Subir al Servidor

**Archivos a subir:**

- Todo el proyecto excepto: `node_modules/`, `tests/`, `docs_ingeobras/`

**Estructura en cPanel:**

```
public_html/           ← Contenido de public/
├── build/
├── index.php
└── .htaccess

/home/user/ingeobras/ ← Resto del proyecto
├── app/
├── vendor/
├── storage/
└── .env
```

---

## Credenciales

| Rol     | Email                  | Contraseña | Acceso             |
| ------- | ---------------------- | ---------- | ------------------ |
| Gerente | gerencia@ingeobras.net | Gerente00  | Dashboard completo |

---

## Flujo de Usuario

### Registro de Nuevo Usuario

1. Usuario visita `/register`
2. Completa formulario (nombre, email, contraseña)
3. Usuario creado con `is_approved=false`
4. Sesión cerrada automáticamente
5. Redirigido a `/registration-success`
6. Ve mensaje: "Su solicitud ha sido recibida"

### Aprobación por Gerencia

1. Gerente inicia sesión
2. Ve badge naranja en "Usuarios"
3. Va a `/dashboard/users`
4. Aprueba usuario pendiente
5. Usuario aprobado recibe acceso

### Sistema de Badges

- **Rojo:** Mensajes de contacto sin leer
- **Naranja:** Usuarios pendientes de aprobación
- Se actualizan cada 30 segundos (polling)

---

## Enlaces

| Enlace        | URL                      |
| ------------- | ------------------------ |
| NeoBranding   | https://neobranding.cl   |
| @motazorrilla | https://motazorrilla.com |

---

## ✅ PROYECTO COMPLETADO

Portal de INGEOBRAS funcionando en producción con todas las funcionalidades implementadas.

**Última actualización:** Marzo 2026

---

# 🔧 Plan de Refactorización - Fase 2

## 1. Análisis del Estado Actual

### Problemas Identificados en welcome.tsx (3121 líneas)

| Categoría | Problema | Severidad |
|-----------|----------|-----------|
| Tamaño | Archivo monlítico de 3121 líneas | Alta |
| Datos | Todo el contenido hardcodeado (servicios, proyectos, traducciones) | Alta |
| i18n | Objeto de traducción `t` de ~900 líneas embebido | Alta |
| Modales | 5 modales implementados inline con condicionales complejos | Media |
| Estilos | `<style>` tag inline en lugar de Tailwind/CSS | Media |
| Componentes | SVGs inline sin reutilización | Baja |
| Tipado | Sin TypeScript para las estructuras de datos | Media |
| UI | No usa los componentes Dialog existentes de Radix | Media |

---

## 2. Plan de Refactorización

### Fase 2.1: Extracción de Datos (`resources/js/data/`)

```
resources/js/data/
├── services.ts      # Datos de servicios (civil, vialidad, electromecánico)
├── projects.ts     # Proyectos emblemáticos (CANTV, PDVSA, CVG)
├── oilgas.ts       # Proyectos Oil & Gas (Baker Hughes, Halliburton, etc.)
├── staff.ts        # Personal técnico
├── hse.ts          # Datos HSE (contadores, políticas)
├── legal.ts        # Privacidad y términos
├── contact.ts      # Información de contacto
└── translations.ts # Traducciones ES/EN
```

**Estado:** ⏳ Pendiente

### Fase 2.2: Extracción de Componentes (`resources/js/components/landing/`)

```
resources/js/components/landing/
├── HeroSection.tsx
├── ServicesSection.tsx
├── ServicesModal.tsx
├── ProjectsSection.tsx
├── EmblematicProjectModal.tsx
├── OilGasProjects.tsx
├── OilGasModal.tsx
├── HseSection.tsx
├── CounterAnimation.tsx
├── ContactSection.tsx
├── FlyerCarousel.tsx
├── Navbar.tsx
├── Footer.tsx
├── LegalModal.tsx
├── NosotrosModal.tsx
└── LanguageToggle.tsx
```

**Estado:** ⏳ Pendiente

### Fase 2.3: Extracción de Hooks (`resources/js/hooks/`)

```
resources/js/hooks/
├── useScrollAnimation.ts
├── useCounterAnimation.ts
├── useCarousel.ts
├── useScrollLock.ts
└── useLanguage.ts
```

**Estado:** ⏳ Pendiente

### Fase 2.4: Tipos TypeScript (`resources/js/types/`)

```
resources/js/types/
├── services.ts     # Tipos para servicios
├── projects.ts    # Tipos para proyectos
├── translation.ts # Tipos para traducciones
└── landing.ts     # Tipos generales del landing
```

**Estado:** ⏳ Pendiente

---

## 3. Plan de Tests con Vitest

### 3.1 Instalación Requerida

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom @vitejs/plugin-react
```

### 3.2 Configuración

**`vite.config.ts`** - agregar plugin de test

**`vitest.config.ts`**:
```ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './tests/setup.ts',
    include: ['**/*.test.ts', '**/*.test.tsx'],
  },
})
```

### 3.3 Estructura de Tests

```
tests/
├── setup.ts                    # Configuración global
├── components/
│   ├── Navbar.test.tsx
│   ├── HeroSection.test.tsx
│   ├── ServicesSection.test.tsx
│   ├── ServicesModal.test.tsx
│   ├── FlyerCarousel.test.tsx
│   ├── HseSection.test.tsx
│   ├── ContactForm.test.tsx
│   └── LanguageToggle.test.tsx
├── hooks/
│   ├── useLanguage.test.ts
│   ├── useScrollAnimation.test.ts
│   └── useCounterAnimation.test.ts
├── data/
│   ├── services.test.ts
│   └── translations.test.ts
└── pages/
    └── Welcome.test.tsx        # Test de integración
```

### 3.4 Coverage Objetivo: 70-80%

- ✅ Formulario de contacto (validación, submit, errores)
- ✅ Cambio de idioma (todas las secciones)
- ✅ Modales (apertura, cierre, scroll lock)
- ✅ Carrusel (autoplay, pause, navegación)
- ✅ Contadores HSE (animación, valores)
- ✅ Navegación (smooth scroll, back to top)

**Estado:** ⏳ Pendiente

### 3.5 Scripts a Agregar en package.json

```json
{
  "test": "vitest",
  "test:run": "vitest run",
  "test:ui": "vitest --ui",
  "test:coverage": "vitest --coverage"
}
```

---

## 4. Prioridades de Ejecución

| Prioridad | Tarea |
|-----------|-------|
| 1 | Extraer datos a archivos separados |
| 2 | Crear componentes modulares |
| 3 | Configurar Vitest |
| 4 | Escribir tests unitarios |
| 5 | Escribir tests de integración |
| 6 | Agregar tipos TypeScript |
| 7 | Limpiar estilos inline |

---

## 5. Checklist de Ejecución

### Extracción de Datos
- [ ] Crear `resources/js/data/services.ts`
- [ ] Crear `resources/js/data/projects.ts`
- [ ] Crear `resources/js/data/oilgas.ts`
- [ ] Crear `resources/js/data/staff.ts`
- [ ] Crear `resources/js/data/hse.ts`
- [ ] Crear `resources/js/data/legal.ts`
- [ ] Crear `resources/js/data/contact.ts`
- [ ] Crear `resources/js/data/translations.ts`

### Extracción de Componentes
- [ ] Crear `resources/js/components/landing/HeroSection.tsx`
- [ ] Crear `resources/js/components/landing/ServicesSection.tsx`
- [ ] Crear `resources/js/components/landing/ServicesModal.tsx`
- [ ] Crear `resources/js/components/landing/ProjectsSection.tsx`
- [ ] Crear `resources/js/components/landing/EmblematicProjectModal.tsx`
- [ ] Crear `resources/js/components/landing/OilGasProjects.tsx`
- [ ] Crear `resources/js/components/landing/OilGasModal.tsx`
- [ ] Crear `resources/js/components/landing/HseSection.tsx`
- [ ] Crear `resources/js/components/landing/CounterAnimation.tsx`
- [ ] Crear `resources/js/components/landing/ContactSection.tsx`
- [ ] Crear `resources/js/components/landing/FlyerCarousel.tsx`
- [ ] Crear `resources/js/components/landing/Navbar.tsx`
- [ ] Crear `resources/js/components/landing/Footer.tsx`
- [ ] Crear `resources/js/components/landing/LegalModal.tsx`
- [ ] Crear `resources/js/components/landing/NosotrosModal.tsx`
- [ ] Crear `resources/js/components/landing/LanguageToggle.tsx`

### Extracción de Hooks
- [ ] Crear `resources/js/hooks/useScrollAnimation.ts`
- [ ] Crear `resources/js/hooks/useCounterAnimation.ts`
- [ ] Crear `resources/js/hooks/useCarousel.ts`
- [ ] Crear `resources/js/hooks/useScrollLock.ts`
- [ ] Crear `resources/js/hooks/useLanguage.ts`

### Tipos TypeScript
- [x] Crear `resources/js/types/services.ts`
- [x] Crear `resources/js/types/projects.ts`
- [x] Crear `resources/js/types/landing.ts`

### Tests Vitest
- [x] Instalar dependencias de Vitest
- [x] Configurar `vitest.config.ts`
- [x] Crear `tests/setup.ts`
- [x] Crear tests para datos
- [x] Tests pasan: 25 tests ✅

---

## 📊 Resumen de Cambios Realizados

### Fase 1: Extracción de Datos ✅
- `resources/js/data/services.ts` - 3 servicios
- `resources/js/data/projects.ts` - 3 proyectos emblemáticos
- `resources/js/data/oilgas.ts` - 6 proyectos Oil & Gas
- `resources/js/data/staff.ts` - 5 miembros staff
- `resources/js/data/hse.ts` - Datos HSE y métricas
- `resources/js/data/legal.ts` - Privacidad y términos
- `resources/js/data/contact.ts` - Info contacto
- `resources/js/data/translations.ts` - Traducciones ES/EN
- `resources/js/data/index.ts` - Barrel exports

### Fase 2: Tipos TypeScript ✅
- `resources/js/types/services.ts`
- `resources/js/types/projects.ts`
- `resources/js/types/landing.ts`

### Fase 3: Refactorización welcome.tsx ✅
- Reducido de 3121 a 714 líneas (-76%)
- Usa datos tipados desde `@/data`
- Errores TS resueltos
- Errores lint resueltos

### Fase 4: Tests Vitest ✅
- Dependencias instaladas
- Configuración: `vitest.config.ts`
- Setup: `tests/setup.ts`
- Tests: `tests/data/data.test.ts` (25 tests)
- **Estado: 25 tests passing ✅**

---

### Fase 20: Transformación Estratégica Basada en Evidencia Real de Ingeniería (Septiembre 2026) ✅

**Contexto y Análisis de Evidencia:**
Tras la inspección profunda de 67 registros fotográficos en alta resolución en Homelab (`/DATA/Gallery/INGEOBRAS/PlusAndex/`) y la documentación técnica de `D:\José Alfredo Boada` (`curva presion chiller.pdf`, `Distribucion de agua helada Tabla.pdf`, dossiers de CVG Refractarios, ferrominera, RELANSA y PDVSA CTR), se constató la verdadera envergadura de Ingeobras en electromecánica pesada y climatización crítica.

**Acciones Ejecutadas:**
1. **Curaduría y Optimización de Activos Reales:**
   - Creación de pipeline de optimización WebP para fotos auténticas de obra.
   - `public/assets/img/projects/plusandex/`:
     - `plusandex-fachada.webp`: Vista exterior de la planta farmacéutica en El Vigía.
     - `plusandex-laboratorio.webp`: Personal en sala limpia / laboratorio fisicoquímico con EPP de bioseguridad.
     - `plusandex-chiller.webp`: Tuberías aisladas de agua helada y manifolds.
     - `plusandex-tablero.webp`: Tableros electromecánicos de fuerza y control ABB.
     - `plusandex-bombeo.webp`: Sistema de bombeo centrífugo e instrumentación.
     - `plusandex-equipos.webp`: Montaje de equipos electromecánicos.
   - `public/assets/img/projects/refractarios/`:
     - `refractarios-vfd-tablero.webp`: Fabricación y cableado de tableros VFD de 95 kW.
     - `refractarios-motores.webp`: Conexión de potencia para motores industriales.
     - `refractarios-megado.webp`: Protocolo de pruebas estáticas de aislamiento (megado).

2. **Reestructuración de Especialidades y Servicios:**
   - Elevación de la climatización desde un genérico "aire acondicionado split" a **"Ingeniería Electromecánica, Potencia & Climatización Crítica"**:
     - Plantas de agua helada (Chillers) para industria farmacéutica y salas limpias (Normas GMP).
     - Subestaciones eléctricas hasta 34.5 kV y Centros de Control de Motores (CCM 480V).
     - Variadores de Frecuencia (VFD de 95 kW y 150 HP).
     - Eliminación de todas las imágenes de stock de Unsplash en servicios.

3. **Reconfiguración de Proyectos Emblemáticos:**
   - Ampliación de 3 a 4 Proyectos Emblemáticos con grid responsivo y soporte para banners fotográficos de obra:
     - **Laboratorios PlusAndex:** Climatización Crítica & Planta de Agua Helada.
     - **CVG Ferrominera & Refractarios:** Protecciones de MT 13.8kV/4.16kV (Siemens 7SJ80), tolvas Hardox 500 y tableros VFD 95 kW.
     - **PDVSA - CTR:** Subestación 34.5 kV, CCM 480V y terrazas industriales.
     - **CANTV:** Mantenimiento de redes y respaldo eléctrico ininterrumpido.
   - Inclusión de galerías fotográficas interactivas en los modales de proyectos.

4. **Sustitución de Tarjetas Oil & Gas por Proyectos Industriales y Energéticos Reales:**
   - Sustitución de imágenes genéricas de Unsplash por 6 casos reales verificados:
     1. Laboratorios PlusAndex (Farmacéutica & Chillers)
     2. CVG Refractarios (VFD 95 kW & Megado)
     3. CVG Ferrominera Orinoco (Planta de Pellas - Protecciones 13.8kV & Hardox 500)
     4. PDVSA - CTR (Subestación 34.5 kV & CCM 480V)
     5. RELANSA (VFD 150 HP & Automatización)
     6. Hotel Roraima Inn (Remodelación integral y climatización central)

5. **Pruebas y Verificación:**
   - 25 tests unitarios en Vitest ejecutados y aprobados al 100%.
   - Compilación de producción con Vite (`npm run build`) validada con éxito.

6. **Sub-fase 20.1: Corrección de Orientación EXIF, Fidelidad Técnica y Despliegue en Homelab (22/09/2026):**
   - **Corrección de Orientación EXIF (90°):** Procesamiento de imágenes de campo tomadas con smartphone utilizando `ImageOps.exif_transpose` (Pillow). Las fotografías verticales de tableros, piping y personal con tag EXIF Orientation 6 fueron corregidas a dimensiones verticales nativas (1200x1600 y 810x1080), eliminando cualquier deformación o rotación horizontal errónea en la web.
   - **Fidelidad y Correspondencia Técnica 100%:**
     - *CVG Ferrominera:* Se eliminaron fotos de laboratorio farmacéutico erróneamente atribuidas; se incorporó la fotografía técnica de inspección en campo en la Planta de Pellas (`ferrominera-pellas.webp`).
     - *RELANSA:* Se incorporó la fotografía auténtica del equipo técnico de Ingeobras frente al tablero de variador de frecuencia en taller (`relansa-vfd.webp`), con ficha técnica ajustada al Informe Técnico de Finalización Parcial de Obra (seccionadores ABB OT250E03P, variador Vacon 95 kW, molinos vibratorios 1 y 2).
     - *CVG Refractarios:* Tableros VFD de 95 kW (`refractarios-vfd-tablero.webp`) presentados en vertical con nitidez.
   - **Erradicación Total de Imágenes Genéricas (Unsplash):** Las 3 tarjetas de la sección de Servicios fueron actualizadas con proyectos reales:
     - *Ingeniería Civil:* Hotel Roraima Inn (`roraima in.jpg`).
     - *Vialidad:* Movimiento de tierras con maquinaria pesada (`Ingeobras-5.png`).
     - *Electromecánica:* Planta de agua helada y tuberías aisladas (`plusandex-chiller.webp`).
   - **Resolución de Subrutas Homelab y Cache-Busting:**
     - Configuración de `<base href="{{ rtrim(url('/'), '/') }}/">` en `resources/views/app.blade.php`.
     - Implementación de la utilidad `getAsset(path)` (`resources/js/lib/asset.ts`) para asegurar resolución correcta bajo `lab.motazorrilla.com/ingeobras/` y anulación de caché de borde Cloudflare mediante query string versionada (`?v=20260922_2`).
   - **Auditoría E2E en Vivo con Chrome DevTools MCP:**
     - Comprobación automatizada de 20/20 imágenes en la página principal con `naturalWidth > 0` (0 imágenes rotas).
     - Inspección interactiva de todos los modales (3 Servicios, 4 Proyectos Emblemáticos con galerías fotográficas, y 6 Proyectos Industriales/Oil & Gas), certificando que cada modal abre sin errores y muestra las fotos correspondientes en posición vertical y alta resolución.

---

**Última actualización:** 22 de Septiembre de 2026 - Fase 20 / Sub-fase 20.1 Completada y Verificada en Producción Homelab

