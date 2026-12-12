/*******************************************/
/*             PERSONA.JS                  */
/*     Datos para PERSONA TEMPLATE         */
/*          [DIU] UX Toolkit v1.0 2019     */
/*          Proyecto: NifluCook            */
/*******************************************/

angular.module("angular", [])
	.controller("controller", ["$scope", function($scope) {
		$scope.Grupo_ID = "NifluCook";
		$scope.Curso = "2026";
		$scope.Github_ID = "https://github.com/proton96/NifluCook";

		$scope.PersonaIndex = 0;
		$scope.Personas = [
			{
				/*************************************/
				/**** PERFIL A: CREADORA Y ORGANIZADORA */
				/*************************************/
				Id: 0,
				Name: "Laura Morales",
				Photo: "woman.png",
				Quote: "Si no paso los ingredientes a la lista antes de salir, siempre vuelvo del súper sin lo más importante.",
				Age: 29,
				Occupation: "Diseñadora gráfica en agencia digital",
				Family: "Vive con su pareja desde hace 3 años",
				Location: "Valencia",
				Character: "Organizada, práctica y muy cuidadosa con su privacidad online",
				PersonalityTraits: [
					{ Name: "Introvertido/reservado Vs Extrov/activo", Value: 3 },
					{ Name: "Realista/práctico Vs Intuición/imaginativo", Value: 2 },
					{ Name: "Racional/analítico Vs Emocional/impulsivo", Value: 2 },
					{ Name: "Flemático/apático Vs Colérico/visceral", Value: 2 }
				],
				Goals: [
					"Guardar sus recetas propias con fotos, tiempos y pasos claros en un mismo sitio.",
					"Pasar los ingredientes de varias recetas a su lista de la compra antes de ir al supermercado.",
					"Mantener su perfil privado por defecto y aprobar solo a familiares y amigos de confianza.",
					"Tachar productos en tiempo real desde el móvil mientras compra, sin anuncios ni distracciones."
				],
				Frustrations: [
					"Que desconocidos puedan ver su perfil o sus recetas sin su permiso.",
					"Tener que apuntar a mano los ingredientes de cada plato en otra app de notas.",
					"Encontrar anuncios o muros de pago justo cuando está cocinando o en el súper.",
					"Registros confusos en los que no llega claro el correo de confirmación o recuperación."
				],
				Bio: "Cocina casi a diario y le gusta guardar sus recetas caseras con fotos para no olvidar cantidades ni trucos. Hasta ahora las tenía repartidas entre notas del móvil, capturas y chats de WhatsApp con su familia. Busca una app sencilla que funcione desde el navegador como PWA, le permita llevar el control total sobre quién ve su recetario y le ahorre tiempo generando la lista de la compra semanal.",
				Tech: [
					{ Name: "TIC / Internet / Correo", Value: 5 },
					{ Name: "Móvil y apps web (PWA)", Value: 5 },
					{ Name: "Redes Sociales", Value: 4 },
					{ Name: "Software y herramientas", Value: 4 }
				],
				Contextos: "Los domingos por la tarde planifica las comidas de la semana con su pareja, añade los ingredientes a su lista en NifluCook y el lunes hace la compra usando el móvil en el supermercado.",
				PreferredChannels: [
					{ Name: "Publicidad Tradicional", Value: 1 },
					{ Name: "Online & Social Media", Value: 4 },
					{ Name: "Recomendaciones & sugerencias", Value: 3 },
					{ Name: "Personas de confianza (amigos, familia)", Value: 5 }
				]
			},
			{
				/*************************************/
				/**** PERFIL B: SEGUIDOR Y EXPLORADOR  */
				/*************************************/
				Id: 1,
				Name: "Javier Navarro",
				Photo: "man.png",
				Quote: "Si la receta es de alguien conocido y viene explicada paso a paso, me animo a cocinarla hoy mismo.",
				Age: 24,
				Occupation: "Técnico de soporte informático",
				Family: "Soltero, vive en piso compartido con dos amigos",
				Location: "Málaga",
				Character: "Curioso, sociable y fan de las apps rápidas que van al grano",
				PersonalityTraits: [
					{ Name: "Introvertido/reservado Vs Extrov/activo", Value: 4 },
					{ Name: "Realista/práctico Vs Intuición/imaginativo", Value: 3 },
					{ Name: "Racional/analítico Vs Emocional/impulsivo", Value: 4 },
					{ Name: "Flemático/apático Vs Colérico/visceral", Value: 3 }
				],
				Goals: [
					"Inspirarse en las recetas reales que suben su hermana y sus amigos en el feed privado.",
					"Enviar con un toque los ingredientes de una receta a su lista de la compra antes de bajar al súper.",
					"Seguir los pasos de cocina desde el móvil apoyado en la encimera sin ventanas molestas.",
					"Gestionar de forma rápida las solicitudes de seguimiento que envía y recibe de sus conocidos."
				],
				Frustrations: [
					"Entrar a ver una receta y tener que cerrar anuncios o aceptar menús interminables antes de leer.",
					"Enviar una solicitud de seguimiento y no saber si sigue pendiente o ya le han aceptado.",
					"Apps recargadas con funciones de pago, dietas complejas o cosas que no necesita.",
					"Listas de la compra incómodas de marcar con una sola mano mientras lleva la cesta."
				],
				Bio: "Se independizó hace menos de un año y está aprendiendo a cocinar platos variados para salir de la rutina. En lugar de perder tiempo en webs llenas de publicidad, prefiere probar las recetas que ya le han salido bien a su círculo cercano. Usa mucho el móvil y el correo, sigue a sus amigos y familiares en NifluCook, y cuando un plato le queda bien le hace una foto y lo comparte en su propio perfil privado.",
				Tech: [
					{ Name: "TIC / Internet / Correo", Value: 5 },
					{ Name: "Móvil y apps web (PWA)", Value: 4 },
					{ Name: "Redes Sociales", Value: 5 },
					{ Name: "Software y herramientas", Value: 4 }
				],
				Contextos: "Al salir del trabajo mira desde el móvil qué recetas han publicado sus amigos en NifluCook, añade los ingredientes a su lista y pasa por el supermercado de camino a casa.",
				PreferredChannels: [
					{ Name: "Publicidad Tradicional", Value: 1 },
					{ Name: "Online & Social Media", Value: 4 },
					{ Name: "Recomendaciones & sugerencias", Value: 4 },
					{ Name: "Personas de confianza (amigos, familia)", Value: 5 }
				]
			}
		];
		$scope.model = $scope.Personas[0];
	}]);
