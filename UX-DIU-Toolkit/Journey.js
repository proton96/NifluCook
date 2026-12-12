/*******************************************/
/*             JOURNEY.JS                  */
/*     Datos para USER JOURNEY MAP         */
/*          [DIU] UX Toolkit v1.0 2019     */
/*          Proyecto: NifluCook            */
/*******************************************/

angular.module("angular", [])
	.controller("controller", ["$scope", function($scope) {
		$scope.Grupo_ID = "NifluCook";
		$scope.Curso = "2026";
		$scope.Github_ID = "https://github.com/proton96/NifluCook";

		$scope.JourneyIndex = 0;

		$scope.Journeys = [
			{
				/*************************************************/
				/**** JOURNEY 1: LAURA MORALES (CREADORA)      ***/
				/*************************************************/
				Id: 0,
				Name: "Laura Morales",
				Photo: "woman.png",

				/*** FASE 1: DESCUBRIMIENTO Y REGISTRO ***/
				goal1: "Descubrimiento y registro: una amiga le recomienda NifluCook, instala la PWA en su móvil, crea su cuenta privada por defecto y valida su correo.",
				touch1: "Pantalla de registro, correo de verificación y vista Mi Perfil",
				feel1: "3",
				con1: "El correo de confirmación tarda un par de minutos en llegar y acaba en la carpeta de promociones, generándole dudas sobre si el alta se ha completado.",
				ima1: "cartoon-phone-sitting.png",

				/*** FASE 2: CONEXION SOCIAL PRIVADA ***/
				goal2: "Conexión social privada: busca a su pareja y a su hermana en Explorar, les envía solicitud de seguimiento y revisa las peticiones recibidas para aprobarlas.",
				touch2: "Buscador Explorar, perfil privado (botón Seguir / Solicitud pendiente) y correo de aviso",
				feel2: "4",
				con2: "Su hermana tarda unas horas en aceptar la solicitud; mientras tanto ve el perfil con candado y no puede consultar todavía una receta que quería mirar.",
				ima2: "cartoon-looking.png",

				/*** FASE 3: PLANIFICACION Y RECETA ***/
				goal3: "Planificación y receta: el domingo abre dos recetas suyas y una de su hermana, y pulsa 'Añadir a mi lista' para pasar los ingredientes sin copiarlos a mano.",
				touch3: "Ficha de receta (bloque de ingredientes y botón Añadir a mi lista)",
				feel3: "5",
				con3: "Algunos ingredientes básicos como sal o aceite ya los tiene en casa, así que tiene que quitarlos o ajustar cantidades rápidamente en la lista antes de salir.",
				ima3: "cartoon-planning.png",

				/*** FASE 4: EN EL SUPERMERCADO (USO ONLINE) ***/
				goal4: "En el supermercado: abre la lista de la compra desde el móvil y va tachando con un toque cada producto según lo mete en el carro.",
				touch4: "Barra inferior > Lista de la Compra y bloque colapsable de Comprados",
				feel4: "2",
				con4: "Como NifluCook funciona 100 % online, al bajar a la planta baja del súper pierde cobertura un momento y no puede marcar un producto hasta recuperar señal.",
				ima4: "cartoon-phone-street.png",

				/*** FASE 5: COCINA PASO A PASO ***/
				goal5: "Cocina paso a paso: prepara una receta nueva apoyando el móvil en la encimera y siguiendo los pasos numerados con los tiempos y cantidades a la vista.",
				touch5: "Ficha de receta (metadatos de tiempo/raciones y pasos numerados)",
				feel5: "4",
				con5: "Con las manos ocupadas o manchadas de cocina le molesta tener que tocar la pantalla para evitar que el móvil se bloquee a mitad de un paso.",
				ima5: "cartoon-reading.png",

				/*** FASE 6: PUBLICACION Y CIRCULO PRIVADO ***/
				goal6: "Publicación privada: termina su plato propio, le hace una foto con el móvil y lo publica en su perfil privado para que solo lo vean sus seguidores aprobados.",
				touch6: "Barra inferior > Crear Receta (subida de foto) y Feed privado",
				feel6: "5",
				con6: "Si la foto original pesa demasiado con datos móviles puede tardar unos segundos en subirse y optimizarse en el servidor, aunque le tranquiliza ver la barra de progreso.",
				ima6: "cartoon-happy.png"
			},
			{
				/*************************************************/
				/**** JOURNEY 2: JAVIER NAVARRO (SEGUIDOR)     ***/
				/*************************************************/
				Id: 1,
				Name: "Javier Navarro",
				Photo: "man.png",

				/*** FASE 1: DESCUBRIMIENTO Y REGISTRO ***/
				goal1: "Descubrimiento y registro: su hermana le pasa el enlace de NifluCook, se registra desde el navegador móvil, confirma su email y completa su bio.",
				touch1: "Enlace web PWA, formulario de alta y correo de verificación",
				feel1: "4",
				con1: "No recuerda al principio si se registró con su correo personal o el secundario, pero agradece poder confirmar y recuperar el acceso fácilmente por email.",
				ima1: "cartoon-phone.png",

				/*** FASE 2: CONEXION SOCIAL PRIVADA ***/
				goal2: "Conexión social privada: busca los perfiles privados de su hermana y sus amigos del piso, solicita seguirlos y recibe aviso por correo cuando le aprueban.",
				touch2: "Perfil de usuario privado (candado + Solicitud pendiente) y notificación por correo",
				feel2: "3",
				con2: "Al principio se encuentra el feed vacío hasta que alguien le aprueba la solicitud, lo que le hace pensar por un momento que no hay contenido cargado.",
				ima2: "cartoon-thinking.png",

				/*** FASE 3: PLANIFICACION Y RECETA ***/
				goal3: "Planificación y receta: al salir del trabajo ve en su Inicio una cena rápida que subió un amigo, revisa tiempo y raciones y manda los ingredientes a su lista.",
				touch3: "Inicio / Feed, Ficha de receta y botón Añadir a mi lista",
				feel3: "5",
				con3: "La receta está pensada para 4 personas y él solo va a cenar para 1, así que tiene que calcular mentalmente la parte proporcional antes de comprar.",
				ima3: "cartoon-deciding.png",

				/*** FASE 4: EN EL SUPERMERCADO (USO ONLINE) ***/
				goal4: "En el supermercado: entra al súper de camino a casa, consulta su lista online y tacha los productos con el pulgar mientras lleva la cesta en la otra mano.",
				touch4: "Vista Lista de la Compra (tachado con un toque y aviso Deshacer)",
				feel4: "4",
				con4: "Tacha un ingrediente sin querer al cambiar de pasillo, aunque consigue corregirlo enseguida pulsando el botón Deshacer; además depende de tener datos móviles activos.",
				ima4: "cartoon-going.png",

				/*** FASE 5: COCINA PASO A PASO ***/
				goal5: "Cocina paso a paso: llega al piso y sigue la receta de su amigo paso a paso desde el móvil, agradeciendo no tener que cerrar anuncios ni pop-ups.",
				touch5: "Ficha de receta (lista de ingredientes y pasos numerados)",
				feel5: "4",
				con5: "Duda en un paso sobre la temperatura exacta del horno porque su amigo lo resumió demasiado, así que le pregunta rápido por mensaje.",
				ima5: "cartoon-why.png",

				/*** FASE 6: PUBLICACION Y CIRCULO PRIVADO ***/
				goal6: "Publicación y gestión social: el plato le sale genial, sube su versión con foto a su perfil privado y acepta la solicitud de seguimiento de un compañero de piso.",
				touch6: "Crear Receta y bandeja de solicitudes en Mi Perfil",
				feel6: "5",
				con6: "Al subir su primera receta duda si todo el mundo podrá verla, hasta que comprueba en su perfil el aviso claro de que su cuenta sigue siendo privada.",
				ima6: "cartoon-PChappy.png"
			}
		];

		$scope.model = $scope.Journeys[0];
	}]);
