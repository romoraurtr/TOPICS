# Ávila Importaciones — Sitio Web Estático

Sitio web estático para una importadora y operadora logística en Venezuela (**Ávila Importaciones**), diseñado para publicación directa en GitHub Pages mediante `.github/workflows/static.yml`.

## Características principales

- **Catálogo interactivo de importación**: filtrado por categoría (*Tecnología y Energía*, *Hogar y Cocina*, *Repuestos Automotrices*, *Lotes Mayoristas*), búsqueda en tiempo real y ordenamiento por precio o disponibilidad en Caracas.
- **Calculadora de envíos Aéreo y Marítimo**: estimación referencial puerta a puerta desde Miami, Panamá (Zona Libre de Colón) y China hacia las principales ciudades de Venezuela, incluyendo manejo aduanal y seguro opcional.
- **Panel de cotización y comprobante descargable**: selección de productos y fletes calculados con generación de resumen copiable o descargable en `.txt`.
- **Rastreo demostrativo de guías**: consulta interactiva de hitos logísticos (`AVL-2026-8841`, `AVL-2026-4120`, `AVL-2026-9055`).

## Seguridad y arquitectura estática

- 100 % HTML, CSS y JavaScript vanilla autocontenido (sin dependencias de CDNs externos).
- Política de Seguridad de Contenidos (`Content-Security-Policy`) sin `'unsafe-inline'` ni `'unsafe-eval'`.
- Construcción segura del DOM mediante `createElement`, `textContent` y `replaceChildren` (sin `innerHTML`).
- **Nota de despliegue (`TODO(security)`)**: GitHub Pages estático no permite configurar cabeceras HTTP personalizadas (`X-Frame-Options`, `X-Content-Type-Options`, `frame-ancestors`, `Strict-Transport-Security`). Si se publica detrás de un proxy/CDN como Cloudflare o Nginx, se recomienda configurar esas cabeceras en el borde.
