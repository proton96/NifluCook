<p align="center">
  <img src="./img/logo.jpeg" alt="Logo de NifluCook" width="240" />
</p>

<h1 align="center">NifluCook</h1>

<p align="center">
  <strong>Tu recetario privado y tu lista de la compra, conectados en una sola app web.</strong><br/>
  Autor: <strong>José Carlos Martín</strong>
</p>

---

## 1. De dónde nace la idea

**NifluCook** surge de una necesidad muy cotidiana que he visto tanto en mi entorno familiar como en mucha otra gente: cuando toca pensar qué cocinar y hacer la compra de la semana, todo suele estar repartido por mil sitios.

Las recetas de casa acaban perdidas entre notas del móvil, capturas de pantalla o chats de WhatsApp; antes de bajar al supermercado hay que volver a apuntar los ingredientes a mano en otra app; y las plataformas grandes de cocina suelen llenarse de anuncios, suscripciones sorpresa o perfiles públicos donde cualquiera puede ver lo que subes.

NifluCook nace para resolver justo eso de forma sencilla: reunir en un único lugar limpio tus recetas, las de tu círculo de confianza y una lista de la compra rápida que se alimenta directamente de ellas.

---

## 2. En qué consiste la aplicación

**NifluCook** es una aplicación web progresiva (**PWA**) que funciona **100 % online** y está alojada en servidor propio. Combina tres bloques pensados para trabajar juntos:

* **Lista de la compra conectada a recetas:** te permite añadir productos a mano o enviar todos los ingredientes de una receta con un solo toque. En el supermercado puedes tachar lo que metes en el carro con un toque, revisar el bloque desplegable de *Comprados* y pulsar *Deshacer* si te equivocas.
* **Recetario personal ordenado:** espacio propio para guardar recetas con foto (optimizada a `.webp`), tiempo de preparación, raciones, ingredientes estructurados y pasos numerados fáciles de seguir desde la encimera.
* **Red social privada por defecto:** cada cuenta nace cerrada al público. Si alguien te busca, solo ve tu cabecera con el aviso de **Cuenta privada** y tiene que enviarte una solicitud; tus recetas solo son visibles para las personas a las que tú apruebas manualmente. Además, el alta, la recuperación de contraseña y los avisos clave funcionan mediante correo electrónico.

---

## 3. Dispositivos y enfoque de diseño

Al construirse como una **PWA**, puedes entrar a NifluCook desde prácticamente cualquier dispositivo sin depender de tiendas de aplicaciones:

* **Móviles (Android e iOS):** se abre desde el navegador y se puede instalar en la pantalla de inicio con su icono para usarla como una app más.
* **Tablets y ordenadores (navegador web):** accesible desde Chrome, Firefox, Safari o Edge sin instalar nada.

### Diseño *mobile-first*, también adaptado a escritorio
La interfaz está pensada **primero para el móvil**, porque es el dispositivo que realmente llevamos en la mano al hacer la compra o apoyado en la cocina mientras seguimos una receta (de ahí la barra de navegación inferior con los 5 accesos principales al alcance del pulgar).

Aun así, **también cuenta con un diseño adaptado para navegador de ordenador y tablet**, aprovechando el ancho extra de la pantalla para consultar varias recetas en rejilla, escribir recetas nuevas con teclado o planificar la compra semanal con total comodidad.

---

## 4. Identidad visual y paleta de colores

El logotipo de NifluCook une en una misma figura una **olla con cubiertos** (cocina) y una **cesta de la compra con un check** (lista y tachado rápido). De ese propio símbolo nace la paleta de colores de la aplicación:

| Color | Código Hex | Uso principal en la interfaz |
| :--- | :---: | :--- |
| ![#1E4D3B](https://placehold.co/16x16/1E4D3B/1E4D3B.png) **Verde bosque (Primario)** | `#1E4D3B` | Color principal de marca, cabeceras, navegación activa y estructura. Transmite calma, confianza y frescura. |
| ![#F26430](https://placehold.co/16x16/F26430/F26430.png) **Naranja terracota (Secundario)** | `#F26430` | Color de acento cálido para botones de acción principales (*Añadir a la lista*, *Guardar receta*, botón `+`). |
| ![#3B8765](https://placehold.co/16x16/3B8765/3B8765.png) **Verde hoja (Acento)** | `#3B8765` | Estados positivos como *Siguiendo*, *Aceptar* y productos marcados como comprados. |
| ![#F4B942](https://placehold.co/16x16/F4B942/F4B942.png) **Mostaza (Soporte)** | `#F4B942` | Color de apoyo para etiquetas de tiempo, destacados suaves y estados *Pendiente*. |
| ![#FAFAFA](https://placehold.co/16x16/FAFAFA/FAFAFA.png) **Neutros (Fondo y Tarjetas)** | `#FAFAFA` / `#FFFFFF` | Fondos limpios, tarjetas claras y textos oscuros (`#1F2937`) que mantienen la lectura cómoda sin ruido visual. |

---

## 5. Investigación y planificación UX/UI desarrollada

Antes de escribir código, se han completado las fases de investigación, arquitectura y diseño estructural del proyecto:

* **1.1 Desk Research:** estudio de patrones habituales (Ley de Jakob), análisis comparativo de 4 apps de referencia (*Cookpad*, *Bring!*, *Ekilu* y *Samsung Food*) y revisión de opiniones reales de usuarios en Google Play, App Store y Reddit.  
  → Ver documento: [docs/1.1-desk-research.md](./docs/1.1-desk-research.md) ([versión PDF](./docs/1.1-desk-research.pdf))
* **1.2 Análisis de Personas:** creación de dos perfiles realistas en `UX-DIU-Toolkit` (**Laura Morales**, perfil creadora y organizadora; y **Javier Navarro**, perfil seguidor y explorador) para tomar decisiones basadas en necesidades reales.  
  → Ver archivos: [UX-DIU-Toolkit/Persona.js](./UX-DIU-Toolkit/Persona.js) · [Vista HTML](./UX-DIU-Toolkit/index.html)
* **1.3 Journey Map:** recorrido cronológico completo en 6 fases para ambos perfiles (registro, conexión privada, planificación, supermercado online, cocina y publicación), detectando emociones y posibles fricciones.  
  → Ver archivos: [UX-DIU-Toolkit/Journey.js](./UX-DIU-Toolkit/Journey.js) · [Vista HTML](./UX-DIU-Toolkit/indexJ.html)
* **1.4 Task Matrix (Matriz de Tareas):** inventario de funcionalidades organizado por los 4 roles (*Visitante*, *Usuario Registrado*, *Seguidor Aceptado* y *Administrador*) con frecuencias de uso (`H`, `M`, `L`) y tareas críticas destacadas.  
  → Ver documento: [docs/1.4-task-matrix.md](./docs/1.4-task-matrix.md)
* **1.5 Sitemap (Mapa del Sitio):** diagrama jerárquico que separa la *Zona Pública* y la *Zona Privada*, diferenciando pantallas estándar, vistas condicionales (privacidad, autoría, admin) y acciones opcionales (filtros).  
  → Ver documento: [docs/1.5-sitemap.md](./docs/1.5-sitemap.md) · [Tablero en FigJam](https://www.figma.com/board/Q49FUi0FiM2pS7ym1xum1q)
* **1.6 Labelling (Etiquetado de Interfaz):** diccionario con los textos exactos de botones, pestañas y avisos en lenguaje cotidiano, evitando tecnicismos y definiendo el alcance de cada elemento.  
  → Ver documento: [docs/1.6-labelling.md](./docs/1.6-labelling.md)
* **1.7 Diseño Lo-Fi (Wireframes de Baja Fidelidad):** 9 pantallas *mobile-first* en escala de grises estricta, sin imágenes reales ni texto dentro de los cuadros, validando la estructura y la barra inferior fija.  
  → Ver documento: [docs/1.7-diseno-lofi.md](./docs/1.7-diseno-lofi.md) · [Archivo en Figma](https://www.figma.com/design/Yyqb5nnIX3fsn2HMKvLbse)
* **1.8 Design System:** identidad de marca y logotipo (con iconos PWA), guía de estilo UI (tokens y componentes reutilizables para Figma y Tailwind CSS) y los 5 patrones de diseño defensivo.  
  → Ver documento: [docs/1.8-design-system.md](./docs/1.8-design-system.md) · [Archivo en Figma](https://www.figma.com/design/yZ9BgUh9Q9a4d9RRwOVBdI)

**Próximas etapas del proyecto:**
* **1.9 Diseño Hi-Fi:** prototipo final interactivo en Figma.
* **Implementación y despliegue:** desarrollo del backend, frontend PWA y puesta en marcha en VPS.

---

## 6. Stack tecnológico

Para llevar NifluCook a producción de forma sólida, escalable y en servidor propio, se ha elegido el siguiente stack:

| Capa | Tecnología | Qué resuelve en NifluCook |
| :--- | :--- | :--- |
| **Frontend (PWA)** | **Angular + Tailwind CSS** | Interfaz *mobile-first* y adaptable a navegador de escritorio, instalable con `manifest.json` y Service Worker ligero, conectada a la API REST. |
| **Backend (API)** | **Java + Spring Boot + Spring Security** | Lógica de negocio, autenticación segura con JWT, control de acceso por cuentas privadas/seguidores y optimización de imágenes al subirlas. |
| **Base de Datos** | **PostgreSQL** | Almacenamiento relacional de usuarios, solicitudes de seguimiento (`PENDING` / `ACCEPTED`), recetas, ingredientes y listas de la compra. |
| **Imágenes y Multimedia** | **Volumen local en VPS (`/uploads`) + Nginx** | Guardado de fotos de perfil y recetas en formato `.webp` y entrega estática rápida con caché HTTP. |
| **Correo Electrónico** | **Spring Boot Mail + SMTP Transaccional (Brevo / Resend)** | Envío fiable de correos de verificación de cuenta, recuperación de contraseña y notificaciones de seguimiento. |
| **Infraestructura y Despliegue** | **Docker + Docker Compose + Nginx + Certbot** | Servicios aislados en contenedores dentro de un VPS propio, proxy inverso y certificados SSL/HTTPS automáticos. |
