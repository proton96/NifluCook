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

## ✅ Checklist de Entrega (Puntos 1.1 – 1.3)

- [ ] **1.1** Documento `1.1-desk-research.md` (y PDF) con Patrones, Benchmarking de 4 apps y Review Mining.
- [ ] **1.2** Archivo `personas.js` modificado con 2 perfiles coherentes y verificado visualmente en `index.html`.
- [ ] **1.3** Archivo `journey.js` modificado con los recorridos completos asociados a los 2 perfiles del punto 1.2.
- [ ] **Git:** Cambios subidos al repositorio compartido con commits descriptivos (`docs: add desk research 1.1`, `feat(ux): add personas 1.2`, `feat(ux): add journey map 1.3`).[cite: 8, 9, 10, 11, 12, 13]