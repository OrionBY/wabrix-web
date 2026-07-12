# Publicación en Hostinger

Este proyecto está preparado para desplegarse como una aplicación Next.js en
Hostinger Business mediante la integración oficial con GitHub.

## Configuración

- Repositorio: `OrionBY/wabrix-web`
- Rama de producción: `main`
- Versión de Node.js: `22.x`
- Comando de instalación: `npm ci`
- Comando de construcción: `npm run build`
- Comando de inicio: `npm run start`
- Framework: `Next.js`

No se requieren variables de entorno para la versión comercial actual.

Cada cambio enviado a `main` puede activar un despliegue automático desde
Hostinger. Las futuras credenciales de servicios deben cargarse en hPanel como
variables de entorno y nunca guardarse en GitHub.
