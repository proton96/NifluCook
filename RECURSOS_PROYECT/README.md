# 🍳 NifluCook — Arquitectura, Alcance y Hoja de Ruta

> **Documento vivo del proyecto:** Este archivo recoge la definición funcional, el stack tecnológico acordado y el estado de avance de las entregas académicas y técnicas de **NifluCook**. Se actualizará progresivamente conforme se completen las distintas fases del proyecto.

---

## 1. Visión General y Alcance Funcional

**NifluCook** es una aplicación web progresiva (**PWA**) que funciona **exclusivamente online** y combina tres pilares en una única interfaz móvil-primera:

1. **Gestor de Lista de la Compra:** Creación, edición y tachado rápido de productos en tiempo real contra el servidor, con posibilidad de importar directamente los ingredientes de cualquier receta.
2. **Recetario Personal:** Alojamiento y organización de recetas propias con fotografías, tiempos, raciones, ingredientes estructurados y pasos de elaboración.
3. **Red Social Privada de Cocina:**
   * **Cuentas privadas por defecto:** Cada usuario dispone de un perfil con biografía y listado de recetas, pero su contenido permanece oculto para desconocidos hasta que aprueba manualmente cada solicitud de seguimiento.
   * **Feed social filtrado:** Visualización de las recetas públicas/compartidas de los usuarios seguidos y aceptados.

---

## 2. Requisitos Técnicos y de Infraestructura

* **Conectividad:** Operación 100 % online (sin sincronización offline ni almacenamiento local de datos en IndexedDB; la PWA actúa como interfaz instalable y receptora de notificaciones).
* **Alojamiento propio (Self-Hosted):** Despliegue integral en un servidor **VPS** propio mediante contenedores Docker.
* **Gestión de Multimedia:** Las fotografías de perfiles y recetas se almacenan directamente en el sistema de archivos del VPS (optimizadas a formato `.webp` en la subida) y se sirven mediante proxy inverso.
* **Correo Transaccional:** Cuenta de correo dedicada del proyecto encargada de:
  * Verificación y alta de nuevos usuarios.
  * Recuperación y restablecimiento de contraseñas olvidadas.
  * Envío de notificaciones relevantes (solicitudes de seguimiento, aprobaciones, etc.).

---

## 3. Stack Tecnológico Acordado

| Capa | Tecnología | Responsabilidad en NifluCook |
| :--- | :--- | :--- |
| **Frontend (PWA)** | **Angular** + **Tailwind CSS** | Interfaz *mobile-first*, instalable mediante `manifest.json` y Service Worker ligero, conectada directamente a la API REST. |
| **Backend (API)** | **Java + Spring Boot** + **Spring Security** | Lógica de negocio, autenticación mediante JWT, control de acceso según privacidad/seguidores y optimización de imágenes en subida. |
| **Base de Datos** | **PostgreSQL** | Persistencia relacional de usuarios, estados de seguimiento (`PENDING` / `ACCEPTED`), recetas, ingredientes y listas de la compra. |
| **Almacenamiento Fotos** | **Volumen local VPS (`/uploads`) + Nginx** | Guardado en disco del servidor y entrega estática rápida con cabeceras de caché HTTP. |
| **Correo Electrónico** | **Spring Boot Mail** + **SMTP Transaccional (Brevo/Resend)** | Envío fiable de correos de registro, recuperación de contraseña y notificaciones sin penalización de spam. |
| **Despliegue e Infra** | **Docker + Docker Compose + Nginx + Certbot** | Orquestación de servicios aislados, proxy inverso y certificados SSL/HTTPS automáticos. |

---

## 4. Evolución por Fases (Planificación de Interfaces Web)

El desarrollo del proyecto sigue las etapas de planificación UX/UI antes de iniciar la implementación del código:

- [ ] **1.1 Desk Research:** Investigación de mercado, patrones de diseño (Ley de Jakob), benchmarking y *review mining*.
- [ ] **1.2 Análisis de Personas (`personas.js`):** Definición de perfiles de usuario semificticios en `UX-DIU-Toolkit`.
- [ ] **1.3 Journey Map (`journey.js`):** Mapeo cronológico de la experiencia, puntos de contacto, emociones y fricciones.
- [ ] **1.4 Task Matrix:** Matriz de funcionalidades por grupo de usuarios y frecuencia de uso.
- [ ] **1.5 Sitemap:** Arquitectura de navegación y vistas condicionales según estado de autenticación y privacidad.
- [ ] **1.6 Labelling:** Glosario de etiquetas de interfaz y *scope notes* orientadas al usuario final.
- [ ] **1.7 Diseño Lo-Fi:** Bocetos estructurales en baja fidelidad de las vistas principales.
- [ ] **1.8 Design System & Strategy:** Priorización MVP, identidad visual (branding/logo), guía de estilo UI y diseño defensivo.
- [ ] **1.9 Diseño Hi-Fi:** Prototipo final interactivo en Figma.
- [ ] **Fase de Implementación:** Despliegue de contenedores en VPS, desarrollo de API en Spring Boot y PWA en Angular.[cite: 8, 10, 12, 14, 16, 18, 20, 23, 25]