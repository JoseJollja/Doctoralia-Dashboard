# Dashboard Doctoralia

Este proyecto es un panel de administración moderno y robusto construido con [Next.js](https://nextjs.org), diseñado para ofrecer una experiencia de usuario fluida y eficiente.

## 🚀 Tecnologías

El proyecto utiliza un stack tecnológico de vanguardia para asegurar rendimiento, escalabilidad y mantenibilidad:

- **Framework Principal**: [Next.js 16](https://nextjs.org) (App Router)
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/)
- **UI & Estilos**: [Tailwind CSS](https://tailwindcss.com/)
- **Componentes**: [React 19](https://react.dev/)
- **Validación de Formularios**: [Zod](https://zod.dev/) + [React Hook Form](https://react-hook-form.com/)
- **Animaciones**: [Motion](https://motion.dev/) (framer-motion)
- **Iconos**: [React Icons](https://react-icons.github.io/react-icons/)
- **Notificaciones**: [Sonner](https://sonner.emilkowal.ski/)
- **Manejo de Fechas**: [date-fns](https://date-fns.org/)
- **Cliente HTTP**: [Axios](https://axios-http.com/)

## 📂 Arquitectura del Proyecto

La estructura del proyecto sigue una arquitectura modular y escalable dentro del directorio `src`:

```
src/
├── app/          # Rutas y páginas de la aplicación (Next.js App Router)
├── assets/       # Recursos estáticos (imágenes, fuentes, etc.)
├── components/   # Componentes reutilizables de UI (Botones, Inputs, Modales)
├── config/       # Configuraciones globales del proyecto
├── context/      # Contextos de React para manejo de estado global
├── enum/         # Enumeraciones y constantes
├── hooks/        # Custom Hooks para lógica reutilizable
├── interfaces/   # Definiciones de tipos y contratos de datos (TypeScript)
├── libs/         # Librerías y utilidades de terceros configuradas
├── mock/         # Datos simulados para desarrollo y pruebas
├── modules/      # Módulos de negocio (lógica específica de cada funcionalidad)
├── utils/        # Funciones de utilidad y helpers
└── proxy.ts      # Configuración de proxy (si aplica)
```

### Patrones de Diseño

- **Modularización**: La lógica de negocio se separa en `modules` para mantener el código organizado y desacoplado.
- **Componentes Atómicos**: Los componentes en `components` son agnósticos a la lógica de negocio siempre que es posible.
- **Tipado Estricto**: Se utiliza TypeScript en todo el proyecto para garantizar la seguridad de tipos.

## 🛠️ Instalación y Desarrollo

### Pre-requisitos

- [Node.js](https://nodejs.org/) (v20 o superior recomendado)
- [pnpm](https://pnpm.io/) (Gestor de paquetes recomendado)

### Pasos

1.  **Clonar el repositorio**:

    ```bash
    git clone <url-del-repositorio>
    cd dashboard-doctoralia
    ```

2.  **Instalar dependencias**:

    ```bash
    pnpm install
    # o
    npm install
    ```

3.  **Configurar variables de entorno**:
    Copia el archivo `.env.example` a `.env` y configura las variables necesarias.

    ```bash
    cp .env.example .env
    ```

    **Variables requeridas:**
    - `NEXT_PUBLIC_API_URL`: URL de la API backend (ej. `http://localhost:3000`).

    **Variables opcionales (Docker):**
    - `PORT`: Puerto donde se expondrá la aplicación (por defecto: `3000`).

4.  **Iniciar el servidor de desarrollo**:
    ```bash
    pnpm dev
    ```
    Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🐳 Docker

Para desplegar o ejecutar la aplicación en un entorno contenerizado, incluimos configuración lista para usar.

### Construir y Correr con Docker Compose

1.  Asegúrate de tener Docker y Docker Compose instalados.
2.  Ejecuta el siguiente comando en la raíz del proyecto:

    ```bash
    docker-compose up --build -d
    ```

3.  La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

### Comandos Útiles

- **Detener contenedores**: `docker-compose down`
- **Ver logs**: `docker-compose logs -f`

## 📦 Scripts Disponibles

- `pnpm dev`: Inicia el servidor de desarrollo.
- `pnpm build`: Construye la aplicación para producción.
- `pnpm start`: Inicia el servidor de producción (requiere `build` previo).
- `pnpm lint`: Ejecuta el linter para verificar calidad de código.

## ☁️ Despliegue

La forma más sencilla de desplegar es usando [Vercel](https://vercel.com), pero gracias a Docker, puedes desplegar en cualquier infraestructura (AWS, Google Cloud, Azure, VPS).

### Vercel

1.  Instala Vercel CLI: `npm i -g vercel`
2.  Ejecuta `vercel` en la raíz del proyecto y sigue las instrucciones.

### Producción (Manual)

```bash
pnpm build
pnpm start
```
