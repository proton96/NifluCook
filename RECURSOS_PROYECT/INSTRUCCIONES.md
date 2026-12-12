# 🛠️ NifluCook — Instrucciones de Desarrollo UX (Puntos 1.1 a 1.3)

Esta guía contiene las instrucciones paso a paso para desarrollar y entregar completos los **tres primeros puntos** de la planificación de interfaces de **NifluCook**.

> **Contexto clave a respetar en todos los puntos:** NifluCook es una PWA **100 % online**, con **cuentas privadas por defecto** (requieren solicitud y aprobación para ver recetas de otros usuarios), **verificación/recuperación por correo electrónico**, lista de la compra vinculada a recetas y alojamiento en servidor propio.

---

## 📌 Punto 1.1: Desk Research (Investigación de Escritorio)

**Objetivo:** Investigar soluciones existentes antes de diseñar cualquier pantalla para detectar estándares de uso, aciertos de la competencia y problemas reales de los usuarios.

**Archivo de entrega:** `docs/1.1-desk-research.md` (y exportación a PDF para la plataforma).

### Qué debes desarrollar exactamente:

1. **Patrones de Diseño (Design Patterns y Ley de Jakob):**
   * Explica qué convenciones esperan encontrar los usuarios en este tipo de apps para que la curva de aprendizaje sea mínima:
     * **Navegación inferior (*Bottom Bar*):** Acceso directo con el pulgar a las secciones clave (*Inicio/Feed*, *Explorar*, *Crear Receta*, *Lista de la Compra*, *Mi Perfil*).
     * **Interacción en Lista de la Compra:** Tachar un ítem con un toque, moverlo a un bloque colapsable de *"Comprados"* y permitir deshacer la acción al instante.
     * **Privacidad de Perfil (Patrón Instagram):** Mostrar avatar, nombre, bio e indicador de *"Cuenta privada"* junto al botón **Seguir** -> **Solicitud pendiente** hasta ser aceptado.
     * **Ficha de Receta:** Imagen destacada superior, metadatos rápidos (tiempo de preparación, raciones), bloque de **Ingredientes** con acción directa *"Añadir a mi lista"* y bloque de **Pasos numerados**.

2. **Benchmarking (Análisis de Competencia — 4 aplicaciones):**
   * Analiza **Cookpad**, **Bring! Lista de compras**, **Ekilu (antes Nooddle)** y **Samsung Food (Whisk)**.
   * Para cada una, documenta en una tabla o ficha comparativa:
     * **Qué hacen muy bien:** Elementos funcionales o visuales que sirven de referencia.
     * **Qué hacen mal:** Carencia o fricción que NifluCook resuelve (ej. exceso de publicidad invasiva, imposibilidad de tener un perfil privado solo para amigos/familia, desconexión entre receta y lista de la compra, o exceso de funciones de pago).

3. **Review Mining (Minería de Opiniones):**
   * Busca reseñas reales de usuarios en Google Play, App Store o Reddit sobre apps de recetas y listas de compra.
   * Documenta al menos **4 o 5 quejas recurrentes** (ej. anuncios a pantalla completa mientras se cocina o compra, recetas expuestas públicamente sin control, ingredientes desordenados al exportarlos, interfaces recargadas) y redacta la solución concreta que aporta NifluCook frente a cada queja.

---

## 📌 Punto 1.2: Análisis de Personas (`personas.js`)

**Objetivo:** Crear perfiles semificticios que representen a los usuarios reales de NifluCook para tomar decisiones de diseño basadas en sus necesidades y frustraciones.

**Archivo de entrega:** `personas.js` dentro del repositorio clonado de `https://github.com/mgea/UX-DIU-Toolkit`.

### Qué debes desarrollar exactamente:

1. **Preparación del entorno:**
   * Clona el repositorio `UX-DIU-Toolkit` (si aún no está en nuestro repo) y localiza el archivo `personas.js`.
   * Revisa la estructura del objeto JavaScript para mantener intactas las claves que lee el `index.html` del toolkit.

2. **Creación de 2 perfiles completos (por integrante):**
   * Sustituye los datos de ejemplo por **2 User Personas** distintos y realistas para NifluCook:
     * **Perfil A (Usuario Creador y Organizador):** Persona que cocina habitualmente, guarda sus propias recetas con fotos, mantiene su perfil privado para compartir solo con su círculo cercano y usa la app para generar la lista de la compra semanal.
     * **Perfil B (Usuario Seguidor / Explorador o Administrador):** Persona que busca inspiración en las recetas de amigos a los que sigue, cocina siguiendo los pasos desde el móvil y gestiona solicitudes de seguimiento.

3. **Contenido obligatorio en cada ficha de `personas.js`:**
   * **Contexto básico:** Nombre completo, edad, ocupación, rasgos de personalidad y biografía (*Acerca de*).
   * **Tecnología (Skills):** Nivel de soltura con móviles, aplicaciones web/PWA, redes sociales y correo electrónico.
   * **Necesidades (Goals):** Objetivos concretos dentro de NifluCook (ej. *"Pasar los ingredientes de varias recetas a mi lista de la compra antes de entrar al súper y compartir mis platos solo con gente de confianza"*).
   * **Frustraciones (Pain Points):** Motivos por los que abandonaría la app (ej. *"Que desconocidos puedan ver mi perfil sin mi permiso"*, *"Tener que apuntar ingredientes uno a uno a mano"* o *"Procesos de registro confusos sin confirmación clara"*).

4. **Verificación:**
   * Abre `index.html` en el navegador y comprueba que ambas fichas cargan sin errores en la consola.

---

## 📌 Punto 1.3: Journey Map (`journey.js`)

**Objetivo:** Representar cronológicamente la historia completa de uso de NifluCook por parte de los perfiles creados en el punto 1.2, desde que nace la necesidad hasta que se resuelve.

**Archivo de entrega:** `journey.js` dentro del mismo repositorio `UX-DIU-Toolkit`.

### Qué debes desarrollar exactamente:

1. **Coherencia con `personas.js`:**
   * Vincula cada recorrido (`journey.js`) directamente con las **2 personas definidas en el punto 1.2**, respetando su nivel tecnológico, personalidad y objetivos.

2. **Fases cronológicas del viaje (5 a 6 etapas mínimas):**
   Estructura cada Journey Map cubriendo el ciclo completo de NifluCook:
   * **Fase 1 — Descubrimiento y Registro:** Recibe recomendación de la app, crea su cuenta privada, confirma su correo electrónico y configura su perfil.
   * **Fase 2 — Conexión Social Privada:** Busca a un amigo/familiar, le envía solicitud de seguimiento (estado *Pendiente*) y recibe confirmación por email/notificación cuando es aceptado.
   * **Fase 3 — Planificación y Receta:** Consulta una receta de un usuario aceptado (o crea una propia) y pulsa *"Añadir ingredientes a la lista de la compra"*.
   * **Fase 4 — En el Supermercado (Uso Online):** Abre su lista de la compra desde el móvil, revisa los productos agrupados y los va tachando en tiempo real conforme los mete en el carro.
   * **Fase 5 — Cocina y Publicación:** Elabora el plato siguiendo los pasos de la ficha, le hace una foto y publica la receta en su perfil privado para sus seguidores aprobados.

3. **Campos obligatorios en cada fase de `journey.js`:**
   * **Cronología / Fase:** Qué está haciendo el usuario en ese momento.
   * **Objetivo:** Qué intenta conseguir en ese paso concreto.
   * **Punto de contacto (*Touchpoint*):** Pantalla o elemento exacto con el que interactúa (ej. *Correo de verificación*, *Perfil de usuario privado*, *Botón Añadir a lista*, *Vista Lista de la compra*).
   * **Emoción:** Nivel de satisfacción/alegría o frustración en escala numérica o visual según el formato de `journey.js`.
   * **Conflictos / Puntos de dolor (*Pain Points*):** Qué problema puede surgir en ese paso (ej. *No llega el correo de activación a la bandeja principal*, *El amigo tarda en aceptar la solicitud*, *Se queda sin cobertura momentánea en el sótano del supermercado*).

---

---

## 📌 Punto 1.4: Task Matrix (Matriz de Tareas)

**Objetivo:** Definir por primera vez el inventario completo de funcionalidades de **NifluCook**, identificar qué grupos de usuarios las utilizan y establecer su frecuencia de uso (`H` = High / Alta, `M` = Medium / Media, `L` = Low / Baja), destacando en **negrita** las funcionalidades críticas de la aplicación.

**Archivo de entrega:** `docs/1.4-task-matrix.md` (o sección dentro del repositorio del proyecto para adjuntar su enlace en la plataforma).

### Qué debes desarrollar exactamente:

1. **Definir los Grupos de Usuarios de NifluCook:**
   * **Usuario Visitante (No autenticado):** Solo puede ver la pantalla de bienvenida/login, registrarse, verificar su cuenta por correo o solicitar el restablecimiento de contraseña.
   * **Usuario Registrado (Creador y Comprador):** Perfil principal que gestiona su propia lista de la compra, crea/edita sus recetas y administra su perfil privado.
   * **Seguidor Aceptado:** Usuario aprobado previamente que puede visualizar el feed y el listado de recetas compartidas en el perfil de otro usuario.
   * **Administrador:** Encargado de moderar contenido reportado, gestionar incidencias de usuarios y supervisar el estado del sistema.

2. **Completar la Matriz de Tareas (Frecuencias `H`, `M`, `L` y Funcionalidades Clave en Negrita):**
   Revisa e incorpora esta tabla base asegurándote de que todas las funcionalidades nucleares estén resaltadas en **negrita**:

| Tareas / Funcionalidades | Visitante (No auth) | Usuario Registrado | Seguidor Aceptado | Administrador |
| :--- | :---: | :---: | :---: | :---: |
| **Registrarse y verificar cuenta por email** | **L** | - | - | - |
| **Iniciar sesión / Cerrar sesión** | **M** | **M** | **M** | **M** |
| Recuperar contraseña olvidada (vía email) | L | L | L | L |
| **Gestionar lista de la compra (añadir/tachar/eliminar)** | - | **H** | - | - |
| **Añadir ingredientes de una receta a la lista** | - | **H** | **H** | - |
| **Crear, editar y eliminar recetas propias (con foto)** | - | **H** | - | - |
| **Ver feed de recetas de usuarios seguidos** | - | **H** | **H** | - |
| **Ver detalle de receta (ingredientes y pasos)** | - | **H** | **H** | M |
| Buscar usuarios y enviar solicitud de seguimiento | - | M | M | - |
| **Aceptar o rechazar solicitudes de seguimiento** | - | **M** | - | - |
| Ver perfil privado (solo cabecera y estado candado) | - | M | - | M |
| **Ver perfil completo y recetas de usuario seguido** | - | - | **H** | M |
| Editar mi perfil (foto, biografía y datos de cuenta) | - | L | L | L |
| Recibir notificaciones (solicitudes / aprobaciones) | - | M | M | L |
| Moderar recetas o suspender cuentas | - | - | - | M |

3. **Criterios de validación antes de subir:**
   * Comprueba que **todas las funcionalidades principales** (lista de la compra, crear receta, añadir ingredientes a la lista, feed social y control de solicitudes de cuenta privada) están marcadas en **negrita** tanto en el nombre de la tarea como en su frecuencia dominante.
   * Verifica que la tabla es 100 % coherente con las necesidades (*Goals*) detectadas en los perfiles de `personas.js` (Punto 1.2) y las fases del `journey.js` (Punto 1.3).

---

## 📌 Punto 1.5: Sitemap (Mapa del Sitio Web)

**Objetivo:** Diseñar el diagrama jerárquico que muestra todas las pantallas de **NifluCook** y cómo están conectadas entre sí, remarcando visualmente las vistas condicionales (según estado de autenticación o si el usuario es seguidor aceptado) y las acciones opcionales como filtros de búsqueda.

**Archivo de entrega:** `docs/1.5-sitemap.md` (o integrado en el repositorio del proyecto para entregar su enlace en la plataforma).

### Qué debes desarrollar exactamente:

1. **Estructura y Jerarquía de Pantallas (100 % coherente con la Task Matrix 1.4):**
   Divide la arquitectura en dos grandes bloques según el estado de sesión del usuario[cite: 16, 17]:
   * **Zona Pública (Usuario No Autenticado):**
     * *Pantalla de Bienvenida / Inicio de Sesión*
     * *Crear Cuenta* -> *Verificación por Correo Electrónico*
     * *Recuperar Contraseña* -> *Restablecer Contraseña (enlace email)*
   * **Zona Privada (Usuario Autenticado — Navegación Principal):**
     * **Inicio (Feed Social):** Muestra las recetas de usuarios seguidos aceptados + *Filtros opcionales* (por tiempo, categoría o ingrediente) -> *Detalle de Receta* -> *Añadir ingredientes a mi lista de la compra*.
     * **Explorar Usuarios:** Buscador de personas -> *Perfil de Otro Usuario* (vista condicional según privacidad):
       * *Si NO es seguidor aceptado:* Vista restringida con candado + botón *Solicitar seguimiento* (*Pendiente*).
       * *Si ES seguidor aceptado:* Vista completa con biografía y listado de recetas -> *Detalle de Receta*.
     * **Nueva Receta:** Formulario de creación (título, foto, tiempos, raciones, ingredientes estructurados y pasos).
     * **Mi Lista de la Compra:** Vista activa en tiempo real con ítems pendientes (tachado rápido), bloque de comprados, añadir producto manual y vaciar comprados.
     * **Mi Perfil:**
       * *Mis Recetas:* Listado propio -> *Detalle de Receta* -> *Editar / Eliminar Receta*.
       * *Solicitudes de Seguimiento:* Bandeja para *Aceptar* o *Rechazar* peticiones pendientes (y ver seguidores/seguidos).
       * *Editar Perfil y Cuenta:* Cambiar avatar/biografía, cambiar contraseña y *Cerrar Sesión*.
     * **Panel de Administración (Condicional — Solo Rol Admin):** Moderación de recetas reportadas y gestión de cuentas.

2. **Diagrama del Sitemap (Código Mermaid listo para renderizar en GitHub):**
   Incluye este diagrama en el documento de entrega. Los colores diferencian las pantallas estándar, las **vistas/acciones condicionales** (privacidad, seguidores o rol admin) y las **acciones opcionales** (filtros):

```mermaid
flowchart TD
    %% Estilos según el estándar de la asignatura (estándar, condicional, opcional)
    classDef standard fill:#ffffff,stroke:#333333,stroke-width:1.5px,color:#111111;
    classDef conditional fill:#fadbd8,stroke:#c0392b,stroke-width:1.5px,color:#111111;
    classDef optional fill:#d5f5e3,stroke:#27ae60,stroke-width:1.5px,color:#111111;

    ROOT[NifluCook PWA]:::standard

    %% ZONA PÚBLICA
    ROOT --> AUTH[Zona Pública / Acceso]:::standard
    AUTH --> LOGIN[Iniciar Sesión]:::standard
    AUTH --> REGISTER[Crear Cuenta]:::standard
    REGISTER --> VERIFY[Verificar Email]:::standard
    AUTH --> FORGOT[Olvidé mi Contraseña]:::standard
    FORGOT --> RESET[Restablecer Clave vía Email]:::standard

    %% ZONA PRIVADA (APP PRINCIPAL)
    LOGIN -->|Autenticado| APP[Navegación Principal]:::standard

    %% 1. FEED
    APP --> FEED[Inicio / Feed Social]:::standard
    FEED --> FILTERS[Aplicar Filtros de Búsqueda]:::optional
    FEED --> RECIPE_DETAIL[Ver Detalle de Receta]:::standard
    RECIPE_DETAIL --> ADD_LIST[Añadir Ingredientes a Lista]:::standard

    %% 2. EXPLORAR Y PRIVACIDAD
    APP --> EXPLORE[Buscar Usuarios]:::standard
    EXPLORE --> OTHER_PROFILE[Perfil de Otro Usuario]:::standard
    OTHER_PROFILE -->|No seguido / Privado| LOCKED[Vista Privada con Candado]:::conditional
    LOCKED --> REQ_FOLLOW[Enviar Solicitud de Seguimiento]:::conditional
    OTHER_PROFILE -->|Seguidor Aceptado| UNLOCKED[Ver Recetas del Usuario]:::conditional
    UNLOCKED --> RECIPE_DETAIL

    %% 3. CREAR RECETA
    APP --> CREATE_RECIPE[Crear Nueva Receta]:::standard

    %% 4. LISTA DE LA COMPRA
    APP --> SHOPPING[Mi Lista de la Compra]:::standard
    SHOPPING --> SHOP_ACTIONS[Añadir / Tachar / Limpiar Comprados]:::standard

    %% 5. MI PERFIL
    APP --> PROFILE[Mi Perfil]:::standard
    PROFILE --> MY_RECIPES[Mis Recetas]:::standard
    MY_RECIPES --> RECIPE_DETAIL
    RECIPE_DETAIL -->|Autor| EDIT_RECIPE[Editar / Eliminar Receta]:::conditional
    PROFILE --> REQUESTS[Gestionar Solicitudes Pendientes]:::conditional
    REQUESTS --> ACCEPT_REJECT[Aceptar / Rechazar Seguidor]:::conditional
    PROFILE --> SETTINGS[Ajustes de Perfil y Cuenta]:::standard
    SETTINGS --> LOGOUT[Cerrar Sesión]:::standard

    %% 6. ADMIN
    APP -->|Rol Admin| ADMIN[Panel de Moderación]:::conditional


---

## 📌 Punto 1.6: Labelling (Etiquetado de Interfaz)

**Objetivo:** Definir el vocabulario exacto de todos los menús, botones, enlaces y secciones de **NifluCook** mediante una tabla de **Label** y **Scope Note**, sustituyendo tecnicismos de desarrollo (como *CRUD*, *token*, *endpoint* o *estado boolean*) por lenguaje cotidiano comprensible para cualquier usuario[cite: 18, 19].

**Archivo de entrega:** `docs/1.6-labelling.md` (o integrado en el repositorio del proyecto para adjuntar su enlace en la plataforma)[cite: 19].

### Qué debes desarrollar exactamente:

1. **Reglas de redacción del Labelling:**
   * **Cero tecnicismos:** No uses términos como *"Autenticar"*, *"Payload"*, *"Flag privado"* o *"Panel del sistema"*; usa lenguaje natural como *"Iniciar sesión"*, *"Cuenta privada"* o *"Mi perfil"*[cite: 18].
   * **Coherencia total con 1.4 y 1.5:** Cada pantalla del **Sitemap (1.5)** y cada acción de la **Task Matrix (1.4)** debe tener su fila correspondiente en la tabla[cite: 19].
   * **Consistencia de verbos:** Usa infinitivos claros para acciones (*"Crear cuenta"*, *"Añadir a la lista"*, *"Cerrar sesión"*) y sustantivos cortos para vistas o pestañas (*"Inicio"*, *"Lista de la compra"*, *"Mis recetas"*).

2. **Tabla de Labelling completa para NifluCook (`Label` + `Scope Note`):**
   Incluye esta tabla en el documento de entrega revisando que cubra todas las pantallas y botones de la aplicación[cite: 18, 19]:

| Label (Etiqueta visible) | Scope Note (Descripción funcional) |
| :--- | :--- |
| **Iniciar sesión** | Pantalla y botón principal que permite acceder a NifluCook introduciendo correo electrónico y contraseña. |
| **Crear cuenta** | Enlace y formulario de registro para dar de alta un nuevo usuario privado tras verificar su correo electrónico. |
| **Olvidé mi contraseña** | Enlace que permite solicitar por correo electrónico un enlace seguro para restablecer la clave de acceso. |
| **Inicio** | Página principal tras iniciar sesión; muestra el muro con las recetas recientes de los usuarios seguidos y aceptados. |
| **Filtrar recetas** | Botón desplegable en *Inicio* que permite acotar las recetas mostradas por tiempo de preparación, categoría o ingrediente. |
| **Explorar** | Sección de búsqueda que permite localizar a otros usuarios por su nombre o alias para enviarles solicitud de seguimiento. |
| **Seguir / Pendiente / Siguiendo** | Botón de estado en el perfil de otro usuario que permite solicitar acceso a sus recetas, indica que la petición espera aprobación o confirma que ya se le sigue. |
| **Cuenta privada** | Aviso visual (acompañado de icono de candado) que informa de que las recetas de ese perfil solo son visibles para seguidores aprobados. |
| **Nueva receta** | Botón principal de la barra de navegación que abre el formulario para publicar una receta con foto, tiempos, ingredientes y pasos. |
| **Guardar receta** | Botón de confirmación dentro del formulario de creación o edición para publicar los cambios en el perfil del usuario. |
| **Añadir a la lista** | Botón dentro de cada receta que envía automáticamente sus ingredientes (o los seleccionados) a *Mi lista de la compra*. |
| **Mi lista de la compra** | Sección principal donde se gestionan los productos pendientes por comprar, permitiendo añadir artículos, marcarlos como comprados o limpiar los ya tachados. |
| **Limpiar comprados** | Botón de acción rápida que elimina de la lista todos los productos que ya han sido marcados como comprados. |
| **Mi perfil** | Vista personal que muestra la foto, biografía, contador de seguidores/seguidos y el listado de recetas propias del usuario. |
| **Mis recetas** | Pestaña dentro de *Mi perfil* que agrupa todas las recetas creadas por el propio usuario para consultarlas, editarlas o borrarlas. |
| **Editar receta / Eliminar receta** | Botones disponibles únicamente para el autor dentro del detalle de su receta para modificar datos o borrarla definitivamente. |
| **Solicitudes** | Bandeja dentro de *Mi perfil* donde el usuario visualiza quién quiere seguirle y puede pulsar *Aceptar* o *Rechazar*. |
| **Aceptar / Rechazar** | Botones de acción directa junto a cada petición pendiente para conceder o denegar acceso a las recetas privadas del perfil. |
| **Editar perfil** | Formulario que permite actualizar la foto de avatar, el nombre visible y la biografía del usuario. |
| **Ajustes de cuenta** | Sección para gestionar credenciales de acceso (cambiar contraseña) y preferencias básicas de la cuenta. |
| **Cerrar sesión** | Botón dentro de *Ajustes de cuenta* que finaliza la sesión activa en el dispositivo y redirige a *Iniciar sesión*. |
| **Moderación** | Sección exclusiva para usuarios con rol administrador destinada a revisar recetas reportadas y gestionar cuentas. |

3. **Criterios de validación antes de subir:**
   * Verifica que ningún `Label` contiene jerga técnica de programación[cite: 18].
   * Comprueba que todos los botones condicionales del Sitemap (*Aceptar/Rechazar*, *Editar/Eliminar receta*, *Moderación*) tienen su `Scope Note` explicando quién puede verlos o ejecutarlos[cite: 16, 18, 19].

---

## ✅ Checklist de Entrega Actualizado (Puntos 1.1 – 1.6)

- [ ] **1.1** Documento `1.1-desk-research.md` (y PDF) con Patrones, Benchmarking de 4 apps y Review Mining[cite: 8, 9].
- [ ] **1.2** Archivo `personas.js` modificado con 2 perfiles coherentes y verificado visualmente en `index.html`[cite: 10, 11].
- [ ] **1.3** Archivo `journey.js` modificado con los recorridos completos asociados a los 2 perfiles del punto 1.2[cite: 12, 13].
- [ ] **1.4** Tabla `Task Matrix` completada con grupos de usuarios, frecuencias (`H/M/L`) y funcionalidades principales en **negrita**[cite: 14, 15].
- [ ] **1.5** `Sitemap` jerárquico creado con leyenda de vistas estándar, condicionales y opcionales[cite: 16, 17].
- [ ] **1.6** Tabla `Labelling` completa con `Label` cotidiano y `Scope Note` para todas las funcionalidades[cite: 18, 19].
- [ ] **Git:** Cambios subidos al repositorio compartido con commit descriptivo (`docs(ux): add labelling 1.6`).


