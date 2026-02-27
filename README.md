# BetterMind - Base de Proyecto

BetterMind es una aplicación web enfocada en la salud mental que permite la conexión entre pacientes y profesionales de la salud.

## Stack Tecnológico 💻
- React + Vite (JavaScript)
- Tailwind CSS
- React Router DOM
- Supabase (PostgreSQL + Auth)
- Lucide React (Íconos)

## Organización para el Equipo (5 personas) 👥

Para el desarrollo fluido del proyecto, se sugiere la siguiente división de responsabilidades:

### 1. Frontend UI Engineer (React & Tailwind)
**Responsabilidades**: Mantenimiento de componentes genéricos (Cards, Navbar, Footer, Buttons), consistencia de estilos con Tailwind, layouts responsive y accesibilidad.
*Foco*: `src/components`, `src/layouts`, `index.css`, validación visual.

### 2. Frontend Logic & State Engineer (React Router & Context)
**Responsabilidades**: Manejo de rutas web, navegación, redirecciones, AuthContext, protección de endpoints y manejo de loading states.
*Foco*: `src/App.jsx`, `src/components/ProtectedRoute.jsx`, `src/context/AuthContext.jsx`.

### 3. Backend Integration Engineer (Supabase & Services)
**Responsabilidades**: Conexión con base de datos, implementación de queries (SELECT, INSERT, UPDATE, DELETE), configuración de Row Level Security (RLS) policies en Supabase.
*Foco*: `src/utils/supabase.js`, desarrollo de custom hooks para DB (ej. `useBlogs()`, `useProfessionals()`).

### 4. Messaging & Forms Specialist
**Responsabilidades**: Creación de formularios interactivos, validación de datos (login, registro), y funcionamiento en tiempo real de los mensajes (chats entre paciente y profesional).
*Foco*: `src/components/MessageForm.jsx`, páginas de Dashboard e inserción/lectura de mensajes.

### 5. Content & Database Manager (Líder Técnico / Integrador)
**Responsabilidades**: Mantenimiento y actualización del esquema SQL, inserción de seed data (profesionales de prueba, blogs de prueba). Manejo del repositorio de GitHub y code reviews (aseguramiento de calidad).
*Foco*: `supabase/schema.sql`, Panel de control en Supabase y PRs en GitHub.

## Pasos para ejecutar 🚀

1. Clona el repositorio.
2. Ejecuta `npm install` para instalar las dependencias.
3. Copia las credenciales de Supabase en archivos de entorno (`.env.local`):
   ```env
   VITE_SUPABASE_URL=tu_url_aqui
   VITE_SUPABASE_ANON_KEY=tu_anon_key_aqui
   ```
4. Ejecuta `npm run dev` para iniciar el entorno de desarrollo.

## Esquema de Base de Datos
El esquema inicial está definido en el archivo `supabase/schema.sql` y está listo para ser ejecutado en el SQL Editor de tu proyecto de Supabase. Maneja la creación de tablas con relaciones UUID y políticas base (RLS).
