'use strict';

/* AulaQuest: aplicación sin bibliotecas externas.
   El contenido de estudio y las preguntas proceden exclusivamente del PDF adjunto. */

const STORAGE_KEY = 'aulaquest_culturadigital_v1';
const LEVELS = ['Básico', 'Intermedio', 'Avanzado', 'Experto', 'Dominio'];
const UNITS = [
  { id:'u6', code:'UNIDAD 6', title:'Interacción y ciudadanía digital', icon:'◉', description:'Identidad, seguridad, plataformas y responsabilidad ambiental en el entorno digital.' },
  { id:'u7', code:'UNIDAD 7', title:'Resolución de problemas algorítmicos', icon:'⌘', description:'Identificar problemas, comprenderlos, comparar alternativas y representar soluciones.' },
  { id:'u8', code:'UNIDAD 8', title:'Lenguaje algorítmico y lógica digital', icon:'⌁', description:'Datos, variables, operadores, estructuras de control y aplicaciones transversales.' }
];

const TOPICS = [
  {
    id:'6.1', unit:'u6', code:'6.1', title:'Ciudadanía e identidad digital', icon:'◎', subtitle:'Pensar antes de dar clic: presencia en la red y convivencia escolar.', refs:'PDF pp. 106–108',
    subtopics:[
      {title:'Identidad digital',text:'Es la suma de las huellas que una persona deja al navegar en internet; no se limita a la foto de perfil o al apodo que usa.',points:['Incluye comentarios, noticias compartidas, “me gusta”, música escuchada públicamente y causas o ideas apoyadas.','Se construye día a día y lo publicado puede permanecer en la red durante años.','Puede influir en oportunidades académicas, laborales y personales.']},
      {title:'Ciudadanía digital responsable',text:'Implica reconocer que detrás de cada usuario, perfil y comentario hay una persona real.',points:['Promueve respeto, tolerancia, solidaridad e inclusión.','Evita cadenas de odio y desinformación.','Utiliza las plataformas para visibilizar aspectos positivos de la comunidad.','La tecnología debe estar al servicio de la persona y favorecer la convivencia.']},
      {title:'Pausa ética antes de publicar',text:'El material propone reflexionar antes de publicar, compartir una imagen o enviar un mensaje.',points:['¿Se lo diría directamente a la cara a esa persona?','¿La información aporta algo constructivo, verdadero y positivo al entorno escolar?','¿Me sentiría orgulloso de que mis padres, maestros o un futuro empleador lo leyeran dentro de cinco años?']}
    ],
    cards:[['¿Qué es la identidad digital?','La suma total de las huellas que dejamos al navegar en internet.'],['¿Qué valores promueve la ciudadanía digital activa?','Respeto, tolerancia, solidaridad e inclusión.'],['¿Qué conviene hacer antes de publicar?','Pausar y reflexionar si el mensaje es respetuoso, verdadero y constructivo.']],
  },
  {
    id:'6.2', unit:'u6', code:'6.2', title:'Credenciales de acceso', icon:'⌑', subtitle:'Privacidad, respeto y seguridad individual.', refs:'PDF pp. 108–109',
    subtopics:[
      {title:'¿Qué son las credenciales de acceso?',text:'Son las llaves de la vida privada y académica en el entorno virtual.',points:['Incluyen cuenta institucional, contraseñas personales, CURP, números PIN y códigos de verificación enviados al celular.','Proteger las credenciales expresa autocuidado y límites personales.','Compartir contraseñas no es una prueba de amistad, confianza o afecto.']},
      {title:'Riesgos de una contraseña comprometida',text:'Cuando otra persona obtiene acceso a una cuenta, puede tomar el control de la identidad digital.',points:['Suplantación de identidad: enviar correos, entregar tareas falsas o publicar comentarios en nombre de otra persona.','Violación de la privacidad y ciberacoso: filtración de fotografías, conversaciones o documentos privados.','Pérdida de la cuenta institucional y de acceso a plataformas educativas, becas, bibliotecas virtuales y trámites.']},
      {title:'Recomendaciones de ciberseguridad del documento',text:'El apartado presenta cuatro recomendaciones concretas dentro de su decálogo.',points:['Crear frases largas como contraseñas, combinando palabras, números y símbolos.','Usar contraseñas diferentes para el correo escolar y las redes sociales.','Cerrar sesión en equipos compartidos y borrar el historial de navegación.','No compartir las contraseñas de acceso.']}
    ],
    cards:[['¿Qué elementos pueden ser credenciales?','Cuenta institucional, contraseñas, CURP, PIN y códigos de verificación.'],['¿Qué es la suplantación de identidad?','Cuando alguien utiliza el acceso o la identidad de otra persona para actuar en su nombre.'],['¿Qué se recomienda en equipos compartidos?','Cerrar sesión en las plataformas y borrar el historial de navegación.']],
  },
  {
    id:'6.3', unit:'u6', code:'6.3', title:'Plataformas de uso cotidiano', icon:'▣', subtitle:'Del entretenimiento a la transformación social y académica.', refs:'PDF pp. 110–112',
    subtopics:[
      {title:'Plataformas como herramientas',text:'Las plataformas digitales no son buenas o malas por sí mismas; su impacto depende de la intención, creatividad y postura ética con que se utilizan.',points:['Redes sociales mencionadas: WhatsApp, Instagram, TikTok y Facebook.','Entornos académicos mencionados: Google Classroom, Teams y portales educativos.','La tecnología puede ser consumo pasivo o una herramienta para investigar, crear y resolver problemas del entorno.']},
      {title:'Del uso pasivo al uso creativo',text:'El material propone orientar las plataformas hacia objetivos académicos, sociales y comunitarios.',points:['Redes sociales: campañas sobre el cuidado del medio ambiente, proyectos científicos y difusión del arte y la cultura local.','Plataformas académicas: foros de debate respetuoso, bibliotecas digitales y repositorios compartidos.','Mensajería: grupos de estudio colaborativo, asesorías entre pares y brigadas de apoyo o ecologistas.']},
      {title:'Autogestión y desconexión consciente',text:'El uso desmedido de redes puede relacionarse con ansiedad, dependencia al “like” y aislamiento de la vida real.',points:['El documento propone pasar tiempo con la familia, hacer deporte, leer libros físicos y dialogar cara a cara.','Se recomienda usar las plataformas con sentido crítico y responsabilidad.']}
    ],
    cards:[['¿De qué depende el impacto de una plataforma?','De la intención, la creatividad y la postura ética con que se utiliza.'],['¿Qué es un uso creativo de la mensajería?','Organizar grupos de estudio, asesorías entre pares o brigadas comunitarias.'],['¿Qué significa desconexión consciente?','Dedicar tiempo a actividades fuera de la pantalla, como convivir, hacer deporte y leer.']],
  },
  {
    id:'6.4', unit:'u6', code:'6.4', title:'Contaminación digital y tecnológica', icon:'♻', subtitle:'Huella de carbono digital y residuos electrónicos.', refs:'PDF pp. 112–114',
    subtopics:[
      {title:'Contaminación digital y centros de datos',text:'La “nube” funciona mediante centros de datos: instalaciones físicas con servidores que operan continuamente.',points:['Los servidores requieren grandes cantidades de energía eléctrica.','También utilizan agua dulce en sistemas de enfriamiento.','Guardar archivos innecesarios, conservar correos antiguos o reproducir videos en máxima resolución consume recursos de esos centros.']},
      {title:'Desechos tecnológicos (e-waste)',text:'Son residuos de aparatos electrónicos, como audífonos, cables, tabletas y teléfonos fuera de uso.',points:['Los dispositivos pueden contener plomo, mercurio, cadmio, arsénico y litio.','En basureros no controlados, las lluvias pueden arrastrar sustancias al subsuelo y contaminar mantos acuíferos.']},
      {title:'Plan de acción ambiental',text:'El documento plantea acciones personales y comunitarias para reducir el impacto digital y tecnológico.',points:['Realizar limpiezas digitales periódicas y eliminar archivos duplicados.','Optimizar el uso de la red y compartir enlaces en lugar de archivos pesados cuando sea posible.','Practicar un consumo tecnológico consciente y cuidar los dispositivos.','Participar en campañas de recolección de pilas, cables y aparatos electrónicos para su reciclaje especializado.']}
    ],
    cards:[['¿Qué son los centros de datos?','Instalaciones físicas con servidores que mantienen servicios digitales funcionando.'],['¿Qué recursos consumen los servidores?','Energía eléctrica y agua dulce para enfriamiento.'],['¿Qué es e-waste?','Desechos tecnológicos o residuos de aparatos electrónicos.']],
  },
  {
    id:'7.1', unit:'u7', code:'7.1', title:'Identificar el problema', icon:'⌕', subtitle:'Distinguir el estado actual del estado deseado.', refs:'PDF pp. 82–86',
    subtopics:[
      {title:'¿Qué es un problema?',text:'Es una situación que impide alcanzar un objetivo o meta deseada; existe una brecha entre el estado actual y el estado deseado.',points:['Identificar correctamente el problema ayuda a evitar soluciones superficiales.','Actuar precipitadamente puede desperdiciar tiempo, esfuerzo y recursos.']},
      {title:'Síntoma y causa raíz',text:'El síntoma es la manifestación visible; la causa raíz es la condición de fondo que lo provoca.',points:['Ejemplo del documento: no entregar una tarea puede ser un síntoma; la falta de un método de agenda puede ser una causa de fondo.','Resolver solo el síntoma puede hacer que el problema continúe.']},
      {title:'Preguntas para delimitar el problema',text:'La caracterización debe basarse en hechos observables y objetivos.',points:['¿Qué está ocurriendo? Describe la situación actual.','¿A quién afecta? Identifica actores o entidades.','¿Dónde sucede? Delimita la ubicación.','¿Cuándo ocurre? Determina frecuencia o momento.','¿Qué consecuencias genera? Evalúa el impacto.']},
      {title:'Relación con el pensamiento algorítmico',text:'Un algoritmo no puede diseñarse correctamente si el problema no está delimitado.',points:['Se precisan el estado inicial, el estado meta y las condiciones de frontera que deben respetarse.']}
    ],
    cards:[['¿Qué es un problema?','Una situación que impide alcanzar un objetivo o meta deseada.'],['¿Qué diferencia hay entre síntoma y causa raíz?','El síntoma es visible; la causa raíz es la condición de fondo que lo provoca.'],['¿Qué debe evitarse al describir un problema?','Las suposiciones; conviene utilizar hechos observables y medibles.']],
  },
  {
    id:'7.2', unit:'u7', code:'7.2', title:'Comprender el problema', icon:'◌', subtitle:'Investigar causas y consecuencias antes de actuar.', refs:'PDF pp. 86–88',
    subtopics:[
      {title:'Investigar antes de solucionar',text:'Comprender un problema significa recopilar información para conocer sus causas, características y consecuencias.',points:['Se debe evitar actuar por intuición o hacer suposiciones sin evidencia.','La información confiable ayuda a tomar decisiones más precisas y reduce el riesgo de errores.']},
      {title:'Herramientas digitales',text:'El material describe herramientas para recopilar, organizar y presentar información.',points:['Formularios digitales: aplicar encuestas; ejemplos: Microsoft Forms y Google Forms.','Hojas de cálculo: organizar datos y elaborar gráficas; ejemplos: LibreOffice Calc y Microsoft Excel.','Procesadores de texto: documentar observaciones; ejemplos: Writer y Word.','Diagramas y gráficas: visualizar resultados y tendencias.']},
      {title:'Ejemplo de análisis de encuesta',text:'Para el problema de entregas tardías, el documento muestra resultados de una encuesta.',points:['Olvidan fechas: 18 estudiantes.','Falta de organización: 12 estudiantes.','Problemas de internet: 5 estudiantes.','Falta de interés: 3 estudiantes.','El análisis concluye que la causa principal no es la conectividad, sino la organización personal.']}
    ],
    cards:[['¿Qué significa comprender un problema?','Investigar y recopilar información para conocer causas, características y consecuencias.'],['¿Qué herramienta permite organizar datos y hacer gráficas?','Una hoja de cálculo, como Calc o Excel.'],['Según la encuesta del material, ¿cuál fue la causa más frecuente?','Olvidar las fechas, con 18 estudiantes.']],
  },
  {
    id:'7.3', unit:'u7', code:'7.3', title:'Analizar alternativas de solución', icon:'⇄', subtitle:'Generar opciones y comparar sus ventajas y limitaciones.', refs:'PDF pp. 88–92',
    subtopics:[
      {title:'¿Qué son las alternativas?',text:'Son diferentes rutas, métodos o propuestas que pueden aplicarse para resolver una misma situación problemática.',points:['Compararlas permite revisar ventajas, desventajas y costos.','Explorar varias opciones ayuda a reducir riesgos y evita apegarse a la primera idea.']},
      {title:'Estrategias para generar opciones',text:'El documento enumera estrategias de creación y exploración de alternativas.',points:['Lluvia de ideas: generar muchas propuestas sin juzgarlas al inicio.','Investigación y estado del arte: revisar cómo se resolvió el problema en otros contextos.','Trabajo colaborativo e interdisciplinario: integrar perspectivas diferentes.','Benchmarking: estudiar soluciones existentes y adaptar buenas prácticas.','Pensamiento lateral o descomposición modular: dividir el problema en partes.']},
      {title:'Criterios para evaluar',text:'Las propuestas se comparan desde dimensiones técnicas, económicas y de uso.',points:['Viabilidad técnica: disponibilidad de herramientas, software, hardware y conocimientos.','Viabilidad económica y de recursos: costos, energía y tiempo dentro del presupuesto.','Impacto y usabilidad: facilidad de adopción y capacidad de atender la causa raíz.']},
      {title:'Ejemplo de alternativas para tareas',text:'El documento contrasta agenda física, calendario digital, alertas por mensajería y correo institucional.',points:['Agenda física: no requiere internet ni dispositivos, pero no envía alertas activas y puede extraviarse.','Calendario digital: se sincroniza y es visible para el grupo, pero requiere conexión periódica y revisión.','Mensajería: es inmediata, aunque puede saturar con avisos y requiere gestionar números o permisos.','Correo: ofrece un registro formal y permite adjuntar materiales, aunque puede tener menor lectura inmediata.']}
    ],
    cards:[['¿Qué es una alternativa de solución?','Una ruta, método o propuesta posible para resolver una situación.'],['¿Qué busca la lluvia de ideas?','Generar propuestas en una primera fase sin juzgarlas.'],['¿Qué evalúa la viabilidad técnica?','Si existen herramientas, software, hardware y conocimientos para construir la propuesta.']],
  },
  {
    id:'7.4', unit:'u7', code:'7.4', title:'Seleccionar la mejor alternativa', icon:'✓', subtitle:'Elegir con criterios y justificar la decisión.', refs:'PDF pp. 93–95',
    subtopics:[
      {title:'¿Qué significa seleccionar?',text:'Es tomar una decisión fundamentada después de generar y comparar propuestas, buscando el mayor impacto positivo con los recursos disponibles.',points:['La mejor alternativa no tiene que ser la más compleja.','Debe atender la causa raíz, ser técnicamente viable, ajustarse al tiempo y presupuesto y generar beneficios medibles y sostenibles.']},
      {title:'Criterios formales',text:'El material señala criterios estandarizados para reducir decisiones basadas solo en preferencias.',points:['Eficacia o efectividad: cuánto resuelve la necesidad.','Costo e inversión: recursos financieros, licencias y materiales.','Tiempo de desarrollo o implementación.','Facilidad de uso o usabilidad.','Disponibilidad y factibilidad técnica.','Escalabilidad y mantenibilidad: facilidad para corregir, actualizar o ampliar.']},
      {title:'Matriz de decisión y ejemplo',text:'Una matriz asigna valoraciones a las alternativas frente a diferentes criterios.',points:['El documento compara agenda física, correo institucional, calendario digital compartido y recordatorios móviles.','La solución seleccionada es el calendario digital colaborativo.','Sus ventajas citadas son sincronización en móviles y computadoras, alertas programadas, información centralizada y baja necesidad de mantenimiento.']},
      {title:'Después de elegir',text:'La decisión da paso al diseño e implementación algorítmica.',points:['Definir el flujo lógico de entradas y salidas.','Elaborar diagramas de flujo.','Escribir pseudocódigo para validar la lógica antes de codificar.']}
    ],
    cards:[['¿Qué debe atender una alternativa óptima?','La causa raíz del problema, no solamente sus síntomas.'],['¿Qué es una matriz de decisión?','Una herramienta para comparar alternativas con valoraciones objetivas según varios criterios.'],['¿Qué solución eligió el ejemplo del documento?','Un calendario digital colaborativo.']],
  },
  {
    id:'7.5', unit:'u7', code:'7.5', title:'Métodos, algoritmos y diagramas de flujo', icon:'▱', subtitle:'Representar procesos de manera ordenada y comprensible.', refs:'PDF pp. 60–66',
    subtopics:[
      {title:'Método y algoritmo',text:'Un método es una serie ordenada de acciones para alcanzar un objetivo. Un algoritmo es un conjunto ordenado, lógico y finito de instrucciones para resolver un problema o tarea.',points:['El método describe de forma general y puede ser flexible.','El algoritmo detalla pasos precisos y ordenados; es fundamental en programación.','Un algoritmo se caracteriza por ser finito, claro, preciso, ordenado y efectivo.']},
      {title:'Entrada, proceso y salida',text:'Son los elementos que organizan la solución de un algoritmo.',points:['Entrada: datos necesarios.','Proceso: operaciones realizadas.','Salida: resultado obtenido.','Ejemplo de promedio: leer calificaciones, sumarlas, dividir entre la cantidad de datos y mostrar el promedio.']},
      {title:'Diagramas de flujo',text:'Representan gráficamente un algoritmo mediante símbolos conectados por flechas.',points:['Óvalo: inicio o fin.','Rectángulo: proceso.','Paralelogramo: entrada o salida.','Rombo: decisión.','Flecha: dirección del flujo.','Reglas: incluir inicio y fin, usar símbolos adecuados, mantener secuencia lógica y evitar cruces innecesarios.']},
      {title:'Estructuras y pseudocódigo',text:'El material presenta tres estructuras básicas y una representación escrita llamada pseudocódigo.',points:['Secuencial: instrucciones una después de otra.','Condicional: decisión según una condición.','Repetitiva: ejecutar una acción varias veces.','Pseudocódigo: instrucciones sencillas, similares al lenguaje cotidiano y no dependientes de un lenguaje específico.','Palabras frecuentes: Inicio, Fin, Leer, Escribir, Definir, Si, Entonces, Sino, Mientras y Para.']},
      {title:'Plan antes de programar',text:'Antes de escribir código se debe comprender qué datos existen, qué resultado se desea y qué pasos deben ejecutarse.',points:['Identificar el problema.','Determinar los datos de entrada.','Diseñar una solución.','Crear el algoritmo.','Representarlo con pseudocódigo o diagrama de flujo.','Convertirlo en código.']}
    ],
    cards:[['¿Qué es un algoritmo?','Un conjunto ordenado, lógico y finito de instrucciones.'],['¿Qué representa el rombo en un diagrama?','Una decisión.'],['¿Qué significa la salida?','El resultado que se obtiene al ejecutar las operaciones del algoritmo.']],
  },
  {
    id:'7.6', unit:'u7', code:'7.6', title:'Herramientas digitales y PSeInt', icon:'⌨', subtitle:'Utilizar una herramienta educativa para crear y ejecutar algoritmos.', refs:'PDF pp. 67–76',
    subtopics:[
      {title:'¿Qué es PSeInt?',text:'PSeInt significa “Pseudo Intérprete” y es una herramienta educativa para aprender programación mediante pseudocódigo en español.',points:['Es gratuito y fácil de usar.','Está disponible en español.','Permite ejecutar algoritmos y generar diagramas de flujo.','Favorece el aprendizaje de la programación.']},
      {title:'Secuencia de instalación y uso',text:'El material explica cómo preparar la herramienta y crear un algoritmo.',points:['Descargar PSeInt desde su sitio oficial o una fuente confiable.','Ejecutar el instalador y seguir el asistente.','Abrir el programa y crear un algoritmo nuevo.','Escribir las instrucciones en pseudocódigo y ejecutar para comprobar.']},
      {title:'Práctica de suma',text:'La práctica guiada solicita dos números, los suma y muestra el resultado.',points:['Definir num1, num2 y resultado como Real.','Leer num1 y num2.','Calcular resultado <- num1 + num2.','Escribir el resultado.','PSeInt permite consultar Ver → Diagrama de Flujo.']},
      {title:'Práctica de promedio',text:'El proyecto integrador usa tres calificaciones para obtener el promedio y determinar si se aprobó.',points:['Leer tres calificaciones y calcular (cal1 + cal2 + cal3) / 3.','La condición del ejercicio: promedio mayor o igual a 6 significa aprobado; menor a 6 significa reprobado.','Se solicita probar el algoritmo, generar el diagrama y guardar evidencias.']}
    ],
    cards:[['¿Qué significa PSeInt?','Pseudo Intérprete.'],['¿Qué permite hacer PSeInt?','Escribir y ejecutar pseudocódigo, además de generar diagramas de flujo.'],['¿Cuál es la fórmula del promedio de tres calificaciones?','(cal1 + cal2 + cal3) / 3.']],
  },
  {
    id:'8.1', unit:'u8', code:'8.1', title:'Datos, información y variables', icon:'▦', subtitle:'Conceptos básicos para almacenar y procesar información.', refs:'PDF pp. 42–46',
    subtopics:[
      {title:'Datos e información',text:'Un dato representa un hecho, observación o característica. La información resulta de organizar y procesar datos para obtener significado.',points:['Los datos aislados pueden tener poco significado.','Ejemplo del material: calificaciones individuales de estudiantes se procesan para obtener el promedio del grupo.']},
      {title:'Tipos básicos de datos',text:'El documento menciona tres tipos básicos para PSeInt.',points:['Numéricos: 10, 25, 3.14.','Texto: “Ana”, “Celaya”.','Lógicos: Verdadero y Falso.']},
      {title:'Variables',text:'Una variable es un espacio de memoria donde se almacena información que puede cambiar durante la ejecución de un programa.',points:['Ejemplo: edad = 16 y posteriormente edad = 17.','Tipos mencionados: numéricos, texto y booleanas.','Una variable booleana solo admite Verdadero o Falso.']},
      {title:'Reglas para nombrar variables',text:'Los nombres deben ser descriptivos y respetar ciertas reglas.',points:['Deben iniciar con una letra.','Pueden incluir números y guion bajo (_).','Ejemplos válidos: nombreAlumno, promedio, edad y codigo_postal.','Ejemplos inválidos: @nombre y precio-total.']}
    ],
    cards:[['¿Qué es un dato?','Una representación de un hecho, observación o característica.'],['¿Qué es información?','El resultado de organizar y procesar datos para obtener significado.'],['¿Qué es una variable?','Un espacio de memoria que almacena información que puede cambiar.']],
  },
  {
    id:'8.2', unit:'u8', code:'8.2', title:'Constantes y expresiones', icon:'π', subtitle:'Valores fijos y combinaciones que producen resultados.', refs:'PDF pp. 47–55',
    subtopics:[
      {title:'Constantes',text:'Una constante es un dato que mantiene siempre el mismo valor durante toda la ejecución del programa.',points:['A diferencia de una variable, no cambia.','Ejemplos del material: PI = 3.1416, IVA = 0.16 y DIAS_SEMANA = 7.']},
      {title:'Diferencias entre variable y constante',text:'La variable puede cambiar, mientras que la constante conserva un valor fijo.',points:['Variable: almacena datos que pueden variar durante la ejecución.','Constante: almacena un valor que se mantiene fijo.']},
      {title:'Expresiones',text:'Una expresión es una combinación de números, variables y operadores que produce un resultado.',points:['Se utilizan para realizar cálculos y tomar decisiones.','Se aplican en aplicaciones bancarias, videojuegos, redes sociales, sistemas escolares, aplicaciones móviles e inteligencia artificial.']},
      {title:'Ejemplo de compra en PSeInt',text:'El ejercicio de una tienda calcula el costo de una compra a partir del producto, cantidad y precio unitario.',points:['total <- cantidad * precio.','El reto adicional calcula iva <- total * 0.16.','Luego calcula totalFinal <- total + iva.']}
    ],
    cards:[['¿Qué es una constante?','Un dato que mantiene el mismo valor durante la ejecución del programa.'],['¿Qué es una expresión?','Una combinación de números, variables y operadores que produce un resultado.'],['¿Cómo se calcula el IVA del ejercicio?','iva <- total * 0.16.']],
  },
  {
    id:'8.3', unit:'u8', code:'8.3', title:'Operadores aritméticos, relacionales y lógicos', icon:'∑', subtitle:'Calcular, comparar y combinar condiciones.', refs:'PDF pp. 24–29',
    subtopics:[
      {title:'¿Qué es un operador?',text:'Es un símbolo o palabra especial que permite realizar una acción sobre uno o más datos.',points:['Permite realizar cálculos, comparar valores, evaluar condiciones y tomar decisiones.']},
      {title:'Operadores aritméticos',text:'Realizan operaciones matemáticas.',points:['+ suma; - resta; * multiplicación; / división; ^ potencia; % residuo.','Ejemplos del material: 5 + 3, 9 - 4, 6 * 8, 20 / 5, 2 ^ 3 y 10 % 3.','Se utilizan para calcular promedios, descuentos, conversiones, intereses y estadísticas.']},
      {title:'Operadores relacionales',text:'Comparan valores y su resultado siempre es Verdadero o Falso.',points:['= igual que; <> diferente que; > mayor que; < menor que; >= mayor o igual que; <= menor o igual que.','Se usan para verificar, por ejemplo, si un estudiante aprobó o si existe suficiente saldo.']},
      {title:'Operadores lógicos',text:'Combinan dos o más condiciones.',points:['Y (AND): ambas condiciones deben cumplirse.','O (OR): al menos una condición debe cumplirse.','NO (NOT): invierte el resultado.','El esquema del PDF muestra como ejemplos de combinación: edad >= 18 Y edad <= 65; día = “sábado” O día = “domingo”; NO (edad >= 18).']}
    ],
    cards:[['¿Qué operación realiza %?','Obtiene el residuo de una división.'],['¿Qué resultado produce un operador relacional?','Verdadero o Falso.'],['¿Qué hace el operador lógico Y?','Exige que ambas condiciones se cumplan.']],
  },
  {
    id:'8.4', unit:'u8', code:'8.4', title:'Estructuras condicionales y repetitivas', icon:'↻', subtitle:'Tomar decisiones y repetir tareas con ciclos.', refs:'PDF pp. 29–38',
    subtopics:[
      {title:'Estructuras condicionales',text:'Permiten que un programa tome decisiones según el resultado de una condición.',points:['Si-Entonces ejecuta instrucciones cuando se cumple la condición.','Si-Sino permite ejecutar una de dos alternativas.','Ejemplo del material: si promedio >= 6, mostrar “Aprobado”; de lo contrario, “Reprobado”.']},
      {title:'Estructuras repetitivas o ciclos',text:'Permiten ejecutar una acción varias veces sin escribir el mismo código repetidamente.',points:['El ciclo Mientras se ejecuta mientras una condición sea verdadera.','El ejemplo de PSeInt inicia un contador en 1, lo muestra, aumenta el valor y repite mientras numero <= 10.']},
      {title:'Ventajas y aplicaciones',text:'Los ciclos automatizan tareas, reducen errores, ahorran tiempo y facilitan el desarrollo de programas.',points:['El documento menciona su uso en publicaciones, estadísticas, reportes, listas de estudiantes y análisis de grandes cantidades de datos.','Las estructuras condicionales aparecen en sistemas escolares, aplicaciones bancarias, compras en línea, videojuegos y redes sociales.']},
      {title:'Ejercicios de la unidad',text:'Las actividades aplican condiciones para aprobar y ciclos para contar o procesar calificaciones.',points:['Programa de aprobación: compara el promedio con 6.','Sistema de descuento escolar: aplica descuentos según el monto de compra.','Reto con ciclo: solicitar cinco calificaciones y calcular el promedio mediante Mientras y un acumulador suma.']}
    ],
    cards:[['¿Para qué sirve una estructura condicional?','Para tomar decisiones según el resultado de una condición.'],['¿Cuándo se ejecuta Mientras?','Mientras su condición sea verdadera.'],['¿Qué ventajas tienen los ciclos?','Automatizan tareas, reducen errores, ahorran tiempo y facilitan programas.']],
  },
  {
    id:'8.5', unit:'u8', code:'8.5', title:'Aplicación transversal en asignaturas', icon:'✣', subtitle:'Aplicar el pensamiento algorítmico en diferentes áreas.', refs:'PDF pp. 1–20',
    subtopics:[
      {title:'¿Qué es una aplicación transversal?',text:'Es el uso de conocimientos o habilidades en diferentes áreas del aprendizaje.',points:['Matemáticas: áreas, perímetros y promedios.','Física: velocidad, distancia y tiempo.','Química: masa molar y concentraciones.','Biología: clasificación y registro de organismos.','Ciencias Sociales: encuestas y análisis de datos.','Administración: control de gastos e inventarios.']},
      {title:'Ejemplos de cálculo',text:'El material explica aplicaciones con fórmulas y algoritmos.',points:['Área de un círculo: Área = π × radio²; el pseudocódigo usa 3.1416 * radio ^ 2.','Velocidad: velocidad = distancia / tiempo.','Masa molar del agua: (2 × Hidrógeno) + Oxígeno; H = 1.008, O = 16.00 y resultado = 18.016 g/mol.']},
      {title:'Procesos y promedios',text:'Los algoritmos también sirven para organizar procesos y cálculos académicos.',points:['Entrevistas: contactar participante, solicitar consentimiento, aplicar entrevista, guardar resultados y analizar información.','Promedio escolar: sumar tres notas mediante un ciclo y dividir entre 3.','Proyecto integrador: solicitar nombre, pedir tres calificaciones, calcular promedio y determinar si aprueba o reprueba.']},
      {title:'Proyecto integrador de evaluación final',text:'La actividad desarrolla una herramienta para calcular el promedio final y mostrar el resultado.',points:['Se capturan el nombre y tres calificaciones.','Se calcula (cal1 + cal2 + cal3) / 3.','Con promedio >= 6 se asigna “APROBADO”; en caso contrario, “REPROBADO”.','El desafío clasifica: 9–10 Excelente; 8–8.9 Muy Bien; 7–7.9 Bien; 6–6.9 Suficiente; menor a 6 Reprobado.']}
    ],
    cards:[['¿Qué significa aplicación transversal?','Usar conocimientos o habilidades en diferentes áreas del aprendizaje.'],['¿Cuál es la fórmula del área del círculo?','Área = π × radio².'],['¿Qué promedio se necesita para aprobar en el proyecto?','6 o más.']],
  }
];

const q = (id, topic, sub, level, type, prompt, answer, explanation, extra={}) => ({id,topic,sub,level,type,prompt,answer,explanation,...extra});
const QUESTION_BANK = {
  '6.1':[
    q('61a','6.1','Identidad digital',1,'mc','¿Qué describe la identidad digital según el material?','La suma de las huellas que dejamos al navegar en internet.','La identidad digital incluye el conjunto de huellas que dejamos en la red, no solo una foto o un apodo.',{options:['La suma de las huellas que dejamos al navegar en internet.','Únicamente la foto del perfil.','Solo el nombre de usuario.','La contraseña de una cuenta.']}),
    q('61b','6.1','Identidad digital',2,'tf','La identidad digital se limita a la foto que elegimos para nuestro perfil.','Falso','El documento aclara que también incluye comentarios, publicaciones, reacciones, música y causas que apoyamos.'),
    q('61c','6.1','Ciudadanía digital',3,'fill','Completa: La ciudadanía digital responsable promueve el respeto, la tolerancia, la solidaridad y la ________.',['inclusion','inclusión'],'La inclusión aparece junto con respeto, tolerancia y solidaridad como valor de convivencia digital.'),
    q('61d','6.1','Pausa ética',4,'match','Relaciona cada pregunta de reflexión con el aspecto que ayuda a revisar.',{a:'Respeto hacia otra persona',b:'Aporte constructivo',c:'Reputación futura'},'Las tres preguntas del material invitan a revisar el trato a otras personas, el valor de la información y cómo se verá en el futuro.',{pairs:[['¿Se lo diría directamente a la cara?','Respeto hacia otra persona'],['¿Aporta algo verdadero y positivo?','Aporte constructivo'],['¿Me sentiría orgulloso en cinco años?','Reputación futura']]}),
    q('61e','6.1','Ciudadanía digital',5,'mc','Un estudiante comparte una publicación para difundir un proyecto científico de su plantel y lo hace con respeto. ¿Qué idea del tema aplica?','Utilizar la red para visibilizar aspectos positivos de la comunidad.','La ciudadanía digital activa utiliza las plataformas para compartir aportes constructivos y positivos.',{options:['Utilizar la red para visibilizar aspectos positivos de la comunidad.','Evitar toda participación en plataformas.','Construir la identidad digital solo con fotografías.','Usar las redes únicamente como entretenimiento.']}),
    q('61f','6.1','Identidad digital',3,'order','Ordena las acciones de una pausa ética antes de publicar, del modo que propone el material.', ['Hacer una pausa','Reflexionar si el mensaje es respetuoso y verdadero','Reconsiderar la publicación si alguna respuesta genera dudas'],'El material recomienda pausar, reflexionar con las preguntas éticas y reconsiderar la publicación cuando hay dudas.',{items:['Reconsiderar la publicación si alguna respuesta genera dudas','Hacer una pausa','Reflexionar si el mensaje es respetuoso y verdadero']})
  ],
  '6.2':[
    q('62a','6.2','Credenciales',1,'mc','¿Cuál de los siguientes elementos es una credencial de acceso mencionada en el documento?','Código de verificación enviado al celular.','El material menciona cuentas institucionales, contraseñas, CURP, PIN y códigos de verificación.',{options:['Código de verificación enviado al celular.','Color de fondo de una aplicación.','Modelo de un cuaderno.','Nombre de una asignatura.']}),
    q('62b','6.2','Riesgos',2,'tf','Compartir la contraseña con amistades es una prueba necesaria de confianza, según el material.','Falso','El documento señala que proteger las contraseñas expresa autocuidado y límites personales; no deben compartirse.'),
    q('62c','6.2','Riesgos',3,'mc','¿Qué riesgo ocurre cuando alguien usa una cuenta ajena para enviar correos o publicar en nombre de su propietario?','Suplantación de identidad.','La suplantación consiste en actuar utilizando la identidad de otra persona.',{options:['Suplantación de identidad.','Limpieza digital.','Consumo consciente.','Sincronización multiplataforma.']}),
    q('62d','6.2','Ciberseguridad',4,'fill','Completa una recomendación del documento: utiliza contraseñas ________ para el correo escolar y las redes sociales.',['diferentes','distintas'],'El documento indica no emplear la misma contraseña en el correo escolar y en las redes de entretenimiento.'),
    q('62e','6.2','Ciberseguridad',5,'order','Ordena las acciones recomendadas al terminar de utilizar una computadora compartida.', ['Cerrar sesión en todas las plataformas','Borrar el historial de navegación','Dejar el equipo sin sesiones abiertas'],'La recomendación concreta es cerrar las sesiones en todas las plataformas y borrar el historial antes de retirarse.',{items:['Borrar el historial de navegación','Cerrar sesión en todas las plataformas','Dejar el equipo sin sesiones abiertas']}),
    q('62f','6.2','Riesgos',3,'mc','¿Cuál de estas consecuencias se relaciona con la pérdida de control de una cuenta institucional?','Perder acceso a plataformas educativas y trámites.','El PDF señala que la cuenta institucional permite acceder a plataformas educativas, becas, bibliotecas virtuales y trámites oficiales.',{options:['Perder acceso a plataformas educativas y trámites.','Aumentar el almacenamiento del dispositivo.','Mejorar automáticamente la reputación.','Reducir el consumo de agua de los centros de datos.']})
  ],
  '6.3':[
    q('63a','6.3','Plataformas',1,'mc','¿Cuál de estas plataformas aparece en el grupo de redes sociales del documento?','Instagram.','Instagram aparece junto con TikTok y Facebook como red social.',{options:['Instagram.','LibreOffice Calc.','PSeInt.','Microsoft Word.']}),
    q('63b','6.3','Uso creativo',2,'tf','El material considera que el impacto de las plataformas depende de la intención, la creatividad y la postura ética.','Verdadero','Esa es la idea central del apartado: las plataformas son instrumentos cuyo impacto depende del uso que se les dé.'),
    q('63c','6.3','Uso creativo',3,'match','Relaciona cada tipo de plataforma con el uso creativo propuesto.',{a:'Foros y repositorios compartidos',b:'Grupos de estudio y asesorías',c:'Campañas audiovisuales comunitarias'},'El cuadro compara redes sociales, plataformas académicas y mensajería con propuestas de uso académico y social.',{pairs:[['Redes sociales','Campañas audiovisuales comunitarias'],['Plataformas académicas','Foros y repositorios compartidos'],['Mensajería instantánea','Grupos de estudio y asesorías']]}),
    q('63d','6.3','Autogestión',4,'mc','¿Qué conjunto de acciones se relaciona con la desconexión consciente descrita en el PDF?','Convivir, hacer deporte, leer libros físicos y dialogar cara a cara.','El material propone dedicar tiempo a la familia, deporte, lectura física y diálogo sin interrupción constante de la pantalla.',{options:['Convivir, hacer deporte, leer libros físicos y dialogar cara a cara.','Compartir noticias sin verificar y permanecer conectado.','Reenviar cadenas y revisar notificaciones continuamente.','Guardar todos los archivos en la nube sin revisarlos.']}),
    q('63e','6.3','Uso creativo',5,'mc','Un grupo usa una plataforma de mensajería para coordinar asesorías entre compañeros con rezago escolar. ¿Qué representa?','Transformar el uso cotidiano en participación académica y social.','El documento presenta el uso de WhatsApp para organizar asesorías pares como un ejemplo de uso creativo con impacto social.',{options:['Transformar el uso cotidiano en participación académica y social.','Convertir el uso de plataformas en consumo pasivo.','Una forma de compartir credenciales.','Una medida de reciclaje electrónico.']}),
    q('63f','6.3','Autogestión',2,'fill','El uso desmedido de redes puede generar ansiedad, dependencia al “like” y ________ de la vida real.',['aislamiento'],'El documento enumera ansiedad, dependencia al “like” y aislamiento de la vida real.')
  ],
  '6.4':[
    q('64a','6.4','Centros de datos',1,'mc','¿Qué son los centros de datos según el material?','Instalaciones físicas con servidores que funcionan continuamente.','La nube se sostiene en centros de datos, instalaciones físicas que albergan servidores.',{options:['Instalaciones físicas con servidores que funcionan continuamente.','Aplicaciones que no requieren computadoras.','Lugares donde se guardan únicamente cables dañados.','Programas para dibujar diagramas de flujo.']}),
    q('64b','6.4','Centros de datos',2,'tf','Los centros de datos requieren energía eléctrica y agua dulce para sus sistemas de enfriamiento.','Verdadero','El documento explica que los servidores consumen energía y agua para evitar el sobrecalentamiento.'),
    q('64c','6.4','E-waste',3,'mc','¿Cuál de estos materiales tóxicos o metales pesados menciona el PDF en los residuos tecnológicos?','Cadmio.','El documento menciona plomo, mercurio, cadmio, arsénico y litio.',{options:['Cadmio.','Madera.','Algodón.','Vidrio común.']}),
    q('64d','6.4','Plan ambiental',4,'order','Ordena las acciones de una campaña de recolección tecnológica que se desprende del plan ambiental.', ['Organizar el acopio de pilas, cables y aparatos en desuso','Reunir los residuos con apoyo del plantel','Entregarlos a centros especializados de reciclaje'],'El plan propone impulsar campañas de acopio y entregar los residuos a centros especializados.',{items:['Entregarlos a centros especializados de reciclaje','Organizar el acopio de pilas, cables y aparatos en desuso','Reunir los residuos con apoyo del plantel']}),
    q('64e','6.4','Plan ambiental',5,'mc','Una persona elimina archivos duplicados, reduce la resolución de videos cuando solo necesita escuchar audio y comparte enlaces en lugar de archivos pesados. ¿Qué principio aplica?','Reducir el consumo de recursos digitales mediante hábitos conscientes.','Son acciones expresamente incluidas en el plan de acción ambiental del documento.',{options:['Reducir el consumo de recursos digitales mediante hábitos conscientes.','Aumentar el consumo de datos para acelerar los servidores.','Reemplazar dispositivos aunque todavía funcionen.','Guardar todo el contenido sin hacer limpieza.']}),
    q('64f','6.4','E-waste',3,'fill','Los desechos tecnológicos también reciben el nombre de ________.',['e-waste','ewaste'],'El material usa el término e-waste para los desechos tecnológicos.')
  ],
  '7.1':[
    q('71a','7.1','Definición',1,'mc','¿Qué es un problema según el documento?','Una situación que impide alcanzar un objetivo o meta deseada.','El PDF define el problema como una brecha entre el estado actual y el estado deseado.',{options:['Una situación que impide alcanzar un objetivo o meta deseada.','Una solución que ya fue probada.','Una instrucción que no cambia.','Un resultado que siempre es correcto.']}),
    q('71b','7.1','Síntoma y causa raíz',2,'tf','El síntoma es la condición de fondo que origina una dificultad.','Falso','El síntoma es la manifestación visible; la causa raíz es la condición de fondo que la desencadena.'),
    q('71c','7.1','Preguntas guía',3,'match','Relaciona cada pregunta para caracterizar el problema con su enfoque.',{a:'Actores o entidades impactadas',b:'Ubicación contextual',c:'Frecuencia o momento',d:'Impacto y consecuencias'},'Las preguntas guía permiten describir a quién afecta, dónde y cuándo ocurre y qué consecuencias genera.',{pairs:[['¿A quién afecta?','Actores o entidades impactadas'],['¿Dónde sucede?','Ubicación contextual'],['¿Cuándo ocurre?','Frecuencia o momento'],['¿Qué consecuencias genera?','Impacto y consecuencias']]}),
    q('71d','7.1','Estado inicial y meta',4,'mc','¿Por qué debe delimitarse el problema antes de diseñar un algoritmo?','Porque se necesita definir el estado inicial, el estado meta y las condiciones de frontera.','El documento relaciona la identificación formal del problema con la definición precisa de esos elementos.',{options:['Porque se necesita definir el estado inicial, el estado meta y las condiciones de frontera.','Porque el algoritmo debe comenzar siempre con una gráfica.','Porque así se evita recopilar datos.','Porque la solución debe ser la más compleja.']}),
    q('71e','7.1','Síntoma y causa raíz',5,'mc','Un alumno entrega tarde las tareas y no utiliza agenda ni recordatorios. Si el retraso es la manifestación visible y la falta de organización es la condición de fondo, ¿cuál es la causa raíz?','La falta de un método de organización personal.','El ejemplo del PDF distingue el síntoma observable de la condición de fondo que lo provoca.',{options:['La falta de un método de organización personal.','El retraso visible en la entrega.','La calificación final del alumno.','La ubicación del salón.']}),
    q('71f','7.1','Preguntas guía',3,'fill','La pregunta “¿Qué consecuencias genera?” permite valorar el ________ del problema.',['impacto'],'En la tabla del documento, esa pregunta se relaciona con el impacto.')
  ],
  '7.2':[
    q('72a','7.2','Comprensión',1,'mc','¿Qué significa comprender un problema?','Recopilar información para conocer sus causas, características y consecuencias.','El documento señala que comprender es investigar antes de intentar solucionar.',{options:['Recopilar información para conocer sus causas, características y consecuencias.','Elegir una alternativa sin investigar.','Escribir directamente el código.','Ignorar las evidencias y actuar por intuición.']}),
    q('72b','7.2','Herramientas',2,'tf','Las hojas de cálculo permiten organizar datos y elaborar gráficas.','Verdadero','El material menciona LibreOffice Calc y Microsoft Excel para organizar datos y elaborar gráficas.'),
    q('72c','7.2','Encuesta',3,'mc','En la encuesta del documento sobre retrasos de tareas, ¿cuántos estudiantes olvidaban las fechas?','18 estudiantes.','El cuadro de resultados muestra 18 para “Olvidan fechas”.',{options:['18 estudiantes.','12 estudiantes.','5 estudiantes.','3 estudiantes.']}),
    q('72d','7.2','Herramientas',4,'match','Relaciona cada herramienta digital con su función.',{a:'Aplicar encuestas',b:'Organizar datos y elaborar gráficas',c:'Documentar observaciones'},'El apartado enumera formularios, hojas de cálculo y procesadores de texto con funciones distintas.',{pairs:[['Formularios digitales','Aplicar encuestas'],['Hojas de cálculo','Organizar datos y elaborar gráficas'],['Procesadores de texto','Documentar observaciones']]}),
    q('72e','7.2','Análisis de encuesta',5,'mc','La encuesta obtuvo 18 respuestas por olvido de fechas, 12 por falta de organización y 5 por problemas de internet. ¿Qué conclusión presenta el material?','La causa principal señalada es la organización personal, no la conectividad.','El análisis del PDF indica que el principal problema no es la conectividad, sino la organización personal.',{options:['La causa principal señalada es la organización personal, no la conectividad.','Los problemas de internet son la causa más frecuente.','La falta de interés es la causa principal.','No hay datos suficientes para comparar las causas.']}),
    q('72f','7.2','Comprensión',3,'fill','Comprender un problema implica investigar antes de ________.',['actuar'],'El texto resume esta etapa como investigar antes de actuar.')
  ],
  '7.3':[
    q('73a','7.3','Alternativas',1,'mc','¿Qué son las alternativas de solución?','Diferentes rutas, métodos o propuestas para resolver una misma situación.','El documento presenta alternativas como caminos distintos para atender un mismo problema.',{options:['Diferentes rutas, métodos o propuestas para resolver una misma situación.','Una única respuesta sin comparación.','Los síntomas visibles del problema.','Los resultados de una encuesta.']}),
    q('73b','7.3','Estrategias',2,'tf','En una lluvia de ideas se busca generar propuestas sin juzgarlas en una primera fase.','Verdadero','Esa es la descripción de brainstorming que aparece en el PDF.'),
    q('73c','7.3','Estrategias',3,'match','Relaciona la estrategia con su descripción.',{a:'Generar propuestas sin juzgarlas al inicio',b:'Estudiar soluciones existentes para adaptar prácticas',c:'Integrar perspectivas de varios perfiles'},'Las estrategias presentadas son lluvia de ideas, benchmarking y trabajo colaborativo e interdisciplinario.',{pairs:[['Lluvia de ideas','Generar propuestas sin juzgarlas al inicio'],['Benchmarking','Estudiar soluciones existentes para adaptar prácticas'],['Trabajo colaborativo','Integrar perspectivas de varios perfiles']]}),
    q('73d','7.3','Criterios',4,'mc','¿Cuál dimensión revisa si existen herramientas, software, hardware y conocimientos para construir una propuesta?','Viabilidad técnica.','El criterio de viabilidad técnica revisa la disponibilidad de herramientas y conocimientos.',{options:['Viabilidad técnica.','Viabilidad económica y de recursos.','Impacto y usabilidad.','Desconexión consciente.']}),
    q('73e','7.3','Comparación',5,'mc','Una agenda física no necesita internet ni dispositivos, pero no envía alertas activas y puede extraviarse. ¿Qué tipo de análisis representa?','Comparación de ventajas y desventajas de una alternativa.','El cuadro del PDF compara explícitamente las fortalezas y limitaciones de la agenda física.',{options:['Comparación de ventajas y desventajas de una alternativa.','Definición de un operador lógico.','Identificación de una causa raíz.','Construcción de un diagrama de flujo.']}),
    q('73f','7.3','Criterios',3,'fill','La dimensión que pregunta qué tan fácil será adoptar la propuesta para los usuarios es el impacto y la ________.',['usabilidad'],'El texto reúne impacto y usabilidad como una dimensión de evaluación.')
  ],
  '7.4':[
    q('74a','7.4','Selección',1,'mc','¿Qué significa seleccionar la mejor alternativa?','Tomar una decisión fundamentada después de comparar propuestas.','La selección se realiza después de generar y comparar múltiples propuestas.',{options:['Tomar una decisión fundamentada después de comparar propuestas.','Elegir la primera idea sin revisar opciones.','Escoger la opción más compleja.','Evitar considerar los recursos disponibles.']}),
    q('74b','7.4','Criterios',2,'tf','La alternativa óptima debe atender la causa raíz y ser viable dentro del tiempo y presupuesto disponibles.','Verdadero','Ambas condiciones aparecen en la descripción de la alternativa óptima.'),
    q('74c','7.4','Criterios',3,'match','Relaciona los criterios formales con lo que evalúan.',{a:'Grado en que resuelve la necesidad',b:'Recursos financieros y materiales',c:'Curva de aprendizaje del usuario',d:'Facilidad para actualizar o ampliar'},'El PDF define eficacia, costo, usabilidad y escalabilidad/mantenibilidad de esta manera.',{pairs:[['Eficacia / efectividad','Grado en que resuelve la necesidad'],['Costo e inversión','Recursos financieros y materiales'],['Facilidad de uso','Curva de aprendizaje del usuario'],['Escalabilidad y mantenibilidad','Facilidad para actualizar o ampliar']]}),
    q('74d','7.4','Matriz de decisión',4,'mc','¿Qué alternativa resultó seleccionada en el ejemplo de entregas tardías?','Calendario digital colaborativo.','El material concluye que el calendario digital compartido ofrece viabilidad global óptima.',{options:['Calendario digital colaborativo.','Agenda física.','Correo institucional solamente.','Recordatorios móviles vía bot/SMS.']}),
    q('74e','7.4','Implementación',5,'order','Ordena los pasos siguientes a la selección de una solución.', ['Definir el flujo lógico','Elaborar el diagrama de flujo','Escribir el pseudocódigo'],'El documento plantea definir el flujo lógico, modelar visualmente con diagramas y formalizar en pseudocódigo.',{items:['Escribir el pseudocódigo','Definir el flujo lógico','Elaborar el diagrama de flujo']}),
    q('74f','7.4','Selección',3,'fill','Una matriz de decisión ayuda a realizar una evaluación ________ de varias alternativas.',['multicriterio','objetiva'],'El apartado presenta la matriz como evaluación multicriterio con ponderaciones objetivas.')
  ],
  '7.5':[
    q('75a','7.5','Algoritmo',1,'mc','¿Cuál es la definición de algoritmo que presenta el documento?','Conjunto ordenado, lógico y finito de instrucciones.','El material destaca el orden, la lógica y la finitud de las instrucciones.',{options:['Conjunto ordenado, lógico y finito de instrucciones.','Una lista de ideas sin orden.','Una imagen que representa datos.','Un programa que no tiene inicio ni fin.']}),
    q('75b','7.5','Diagrama de flujo',2,'tf','El rombo representa una decisión en un diagrama de flujo.','Verdadero','El cuadro de símbolos asigna el rombo a la decisión.'),
    q('75c','7.5','Elementos',3,'match','Relaciona los elementos de un algoritmo con su función.',{a:'Datos necesarios',b:'Operaciones realizadas',c:'Resultado obtenido'},'La tabla de la página 62 define entrada, proceso y salida.',{pairs:[['Entrada','Datos necesarios'],['Proceso','Operaciones realizadas'],['Salida','Resultado obtenido']]}),
    q('75d','7.5','Estructuras',4,'mc','¿Qué estructura ejecuta instrucciones una después de otra?','Estructura secuencial.','La estructura secuencial ejecuta instrucciones una después de otra.',{options:['Estructura secuencial.','Estructura condicional.','Estructura repetitiva.','Matriz de decisión.']}),
    q('75e','7.5','Método y algoritmo',5,'mc','¿Cuál es la diferencia precisa entre método y algoritmo?','El método describe en general cómo realizar una tarea; el algoritmo detalla pasos precisos y ordenados.','La tabla del PDF contrasta la descripción general y flexible del método con el paso a paso preciso del algoritmo.',{options:['El método describe en general cómo realizar una tarea; el algoritmo detalla pasos precisos y ordenados.','El algoritmo es flexible y el método siempre es código.','Ambos significan exactamente lo mismo.','El método solo se utiliza en programación.']}),
    q('75f','7.5','Diagrama de flujo',3,'fill','En un diagrama de flujo, el símbolo de paralelogramo representa la entrada y la ________.',['salida'],'El PDF asigna al paralelogramo las funciones de entrada y salida.')
  ],
  '7.6':[
    q('76a','7.6','PSeInt',1,'mc','¿Qué significa PSeInt?','Pseudo Intérprete.','El material desarrolla el nombre PSeInt como “Pseudo Intérprete”.',{options:['Pseudo Intérprete.','Programa Secuencial Integrado.','Procesador de Señales Inteligentes.','Pseudocódigo de Internet.']}),
    q('76b','7.6','PSeInt',2,'tf','PSeInt permite ejecutar algoritmos y generar diagramas de flujo.','Verdadero','Ambas funciones aparecen en las ventajas de la herramienta.'),
    q('76c','7.6','Práctica de suma',3,'mc','En el algoritmo de suma, ¿qué operación obtiene el resultado?','resultado <- num1 + num2','La práctica lee dos números y asigna su suma a la variable resultado.',{options:['resultado <- num1 + num2','resultado <- num1 * num2','resultado <- num1 / num2','resultado <- num1 - num2']}),
    q('76d','7.6','Uso de PSeInt',4,'order','Ordena el flujo básico para crear y comprobar un algoritmo en PSeInt.', ['Crear un algoritmo nuevo','Escribir las instrucciones en pseudocódigo','Ejecutar para comprobar el funcionamiento'],'El material indica crear un nuevo algoritmo, escribir las instrucciones y ejecutarlo.',{items:['Ejecutar para comprobar el funcionamiento','Crear un algoritmo nuevo','Escribir las instrucciones en pseudocódigo']}),
    q('76e','7.6','Promedio',5,'mc','Un algoritmo lee tres calificaciones y calcula (cal1 + cal2 + cal3) / 3. Después compara el promedio con 6. ¿Qué condición indica aprobado?','promedio >= 6','El ejercicio usa Si promedio >= 6 Entonces para mostrar “Aprobado”.',{options:['promedio >= 6','promedio < 6','promedio = 3','promedio <> 6']}),
    q('76f','7.6','PSeInt',3,'fill','En PSeInt, el material indica que el diagrama de flujo se consulta desde el menú Ver → Diagrama de ________.',['flujo'],'La ruta mostrada es Ver → Diagrama de Flujo.')
  ],
  '8.1':[
    q('81a','8.1','Datos',1,'mc','¿Qué es un dato?','Una representación de un hecho, observación o característica.','Esa es la definición del apartado 8.1.1.',{options:['Una representación de un hecho, observación o característica.','El resultado final de un programa.','Un valor que nunca puede cambiar.','Un símbolo para dibujar decisiones.']}),
    q('81b','8.1','Tipos de datos',2,'tf','Los datos lógicos básicos son Verdadero y Falso.','Verdadero','El material menciona los tipos numéricos, texto y lógicos; estos últimos admiten Verdadero y Falso.'),
    q('81c','8.1','Variables',3,'mc','¿Cuál de estos nombres cumple las reglas de variables indicadas en el documento?','codigo_postal','Los nombres deben iniciar con letra; pueden incluir números y guion bajo; deben ser descriptivos.',{options:['codigo_postal','@nombre','precio-total','7edad']}),
    q('81d','8.1','Datos e información',4,'match','Relaciona el tipo de dato con el ejemplo.',{a:'25',b:'“Celaya”',c:'Verdadero'},'El PDF muestra ejemplos numéricos, de texto y lógicos.',{pairs:[['Numérico','25'],['Texto','“Celaya”'],['Lógico','Verdadero']]}),
    q('81e','8.1','Variables',5,'mc','Una variable edad contiene 16 y después almacena 17 durante la ejecución. ¿Qué característica demuestra?','Que su valor puede cambiar.','La variable guarda un valor que puede modificarse durante la ejecución del programa.',{options:['Que su valor puede cambiar.','Que es una constante.','Que solo admite Verdadero o Falso.','Que no ocupa memoria.']}),
    q('81f','8.1','Datos e información',3,'fill','La información es el resultado de organizar y procesar ________ para obtener significado.',['datos'],'El texto define la información como datos organizados y procesados.')
  ],
  '8.2':[
    q('82a','8.2','Constantes',1,'mc','¿Qué es una constante?','Un dato que mantiene siempre el mismo valor durante la ejecución.','La constante se diferencia de la variable porque no cambia.',{options:['Un dato que mantiene siempre el mismo valor durante la ejecución.','Un dato que cambia en cada operación.','Una combinación de símbolos de un diagrama.','Un resultado de una encuesta.']}),
    q('82b','8.2','Variables y constantes',2,'tf','La variable puede cambiar, mientras que la constante conserva un valor fijo.','Verdadero','Esa es la diferencia presentada en la tabla del PDF.'),
    q('82c','8.2','Expresiones',3,'mc','¿Qué elementos pueden combinarse en una expresión?','Números, variables y operadores.','El material define una expresión como una combinación de números, variables y operadores que produce un resultado.',{options:['Números, variables y operadores.','Únicamente nombres de personas.','Solo constantes de texto.','Imágenes y flechas.']}),
    q('82d','8.2','Ejercicio de compra',4,'fill','En el ejemplo de compra, el total antes del IVA se calcula como cantidad * ________.',['precio'],'El algoritmo multiplica cantidad por precio unitario.'),
    q('82e','8.2','Ejercicio de compra',5,'mc','Si total = 250, ¿qué expresión del reto calcula el IVA de 16%?','iva <- total * 0.16','La actividad indica calcular iva <- total * 0.16 y luego sumar ese IVA al total.',{options:['iva <- total * 0.16','iva <- total + 16','iva <- total / 0.16','iva <- cantidad - precio']}),
    q('82f','8.2','Constantes',3,'mc','¿Cuál ejemplo aparece como constante en el documento?','PI = 3.1416','El PDF enumera PI, IVA y DIAS_SEMANA como ejemplos de constantes.',{options:['PI = 3.1416','edad = 17','nota = nota + 1','nombre = “María”']})
  ],
  '8.3':[
    q('83a','8.3','Aritméticos',1,'mc','¿Qué operador aritmético se utiliza para obtener el residuo?','%','La tabla de operadores asigna % a residuo.',{options:['%','/','^','*']}),
    q('83b','8.3','Relacionales',2,'tf','El resultado de un operador relacional siempre es Verdadero o Falso.','Verdadero','El PDF lo indica de forma explícita y lo muestra con ejemplos de comparaciones.'),
    q('83c','8.3','Lógicos',3,'mc','¿Qué operador lógico exige que ambas condiciones se cumplan?','Y (AND).','El esquema de operadores lógicos muestra que Y (AND) requiere que ambas condiciones sean verdaderas.',{options:['Y (AND).','O (OR).','NO (NOT).','% (residuo).']}),
    q('83d','8.3','Lógicos',4,'match','Relaciona el operador lógico con su función.',{a:'Ambas condiciones deben cumplirse',b:'Al menos una condición debe cumplirse',c:'Invierte el resultado'},'El diagrama de la página 28 distingue Y, O y NO con esas funciones.',{pairs:[['Y (AND)','Ambas condiciones deben cumplirse'],['O (OR)','Al menos una condición debe cumplirse'],['NO (NOT)','Invierte el resultado']]}),
    q('83e','8.3','Aritméticos',5,'mc','En el ejemplo del documento, ¿cuál es el resultado de 10 % 3?','1','El material muestra 10 % 3 = 1 como ejemplo del operador de residuo.',{options:['1','2','3','0']}),
    q('83f','8.3','Relacionales',3,'fill','El operador <> significa ________ que.',['diferente'],'La tabla de operadores relacionales define <> como diferente que.')
  ],
  '8.4':[
    q('84a','8.4','Condicionales',1,'mc','¿Qué permite hacer una estructura condicional?','Tomar decisiones según el resultado de una condición.','El programa ejecuta determinadas instrucciones dependiendo de la condición.',{options:['Tomar decisiones según el resultado de una condición.','Repetir siempre sin revisar condiciones.','Almacenar únicamente texto.','Dibujar los símbolos de un diagrama.']}),
    q('84b','8.4','Ciclos',2,'tf','El ciclo Mientras se ejecuta mientras su condición sea verdadera.','Verdadero','El documento define de esta forma la estructura Mientras.'),
    q('84c','8.4','Condicionales',3,'mc','En el programa de aprobación, ¿qué sucede cuando promedio >= 6?','Se muestra “Aprobado”.','El pseudocódigo de ejemplo muestra “Aprobado” cuando la condición es verdadera.',{options:['Se muestra “Aprobado”.','Se muestra “Reprobado”.','Se repite la lectura de la nota sin fin.','Se borra la variable promedio.']}),
    q('84d','8.4','Ciclos',4,'order','Ordena las instrucciones del contador del 1 al 10.', ['Iniciar numero en 1','Mientras numero <= 10, mostrar numero','Aumentar numero en 1','Finalizar el ciclo cuando la condición sea falsa'],'El ejemplo establece el contador, revisa la condición, escribe el número y lo incrementa en cada repetición.',{items:['Aumentar numero en 1','Mientras numero <= 10, mostrar numero','Iniciar numero en 1','Finalizar el ciclo cuando la condición sea falsa']}),
    q('84e','8.4','Ejercicios',5,'mc','La actividad pide calcular el promedio de cinco calificaciones con un ciclo Mientras. ¿Qué variable se indica como acumuladora?','suma','La pista de la actividad señala usar Mientras y una variable acumuladora llamada suma.',{options:['suma','radio','edad','descuento']}),
    q('84f','8.4','Ciclos',3,'fill','Una estructura repetitiva también recibe el nombre de ________.',['ciclo','ciclos'],'El texto la presenta como estructura repetitiva o ciclo.')
  ],
  '8.5':[
    q('85a','8.5','Aplicación transversal',1,'mc','¿Qué es una aplicación transversal?','El uso de conocimientos o habilidades en diferentes áreas del aprendizaje.','Esa es la definición que aparece en la página 4 del PDF.',{options:['El uso de conocimientos o habilidades en diferentes áreas del aprendizaje.','Aplicar una sola fórmula en matemáticas.','Utilizar una computadora únicamente en informática.','Repetir un algoritmo sin modificarlo.']}),
    q('85b','8.5','Asignaturas',2,'match','Relaciona cada asignatura con su aplicación del pensamiento algorítmico.',{a:'Velocidad, distancia y tiempo',b:'Masa molar y concentraciones',c:'Clasificación y registro de organismos',d:'Control de gastos e inventarios'},'La tabla de la página 4 presenta estas correspondencias por asignatura.',{pairs:[['Física','Velocidad, distancia y tiempo'],['Química','Masa molar y concentraciones'],['Biología','Clasificación y registro de organismos'],['Administración','Control de gastos e inventarios']]}),
    q('85c','8.5','Fórmulas',3,'mc','¿Qué fórmula utiliza el ejemplo para calcular el área de un círculo?','Área = π × radio²','El ejemplo de matemáticas presenta Área = π × radio² y en el pseudocódigo usa 3.1416 * radio ^ 2.',{options:['Área = π × radio²','Velocidad = distancia / tiempo','Masa molar = 2 × Oxígeno + Hidrógeno','Promedio = suma × 3']}),
    q('85d','8.5','Física y química',4,'mc','Con distancia y tiempo como datos, ¿qué operación calcula la velocidad en el ejemplo?','Dividir la distancia entre el tiempo.','El apartado de física indica velocidad = distancia / tiempo.',{options:['Dividir la distancia entre el tiempo.','Multiplicar distancia por tiempo.','Sumar distancia y tiempo.','Restar el tiempo a la distancia.']}),
    q('85e','8.5','Química',5,'mc','El ejemplo del agua usa H = 1.008 y O = 16.00. ¿Qué masa molar muestra el documento para H₂O?','18.016 g/mol','El cálculo indicado es (2 × Hidrógeno) + Oxígeno y el resultado se presenta como 18.016 g/mol.',{options:['18.016 g/mol','16.00 g/mol','2.016 g/mol','20.016 g/mol']}),
    q('85f','8.5','Entrevistas',3,'order','Ordena las etapas del ejemplo de registro de entrevistas.', ['Contactar participante','Solicitar consentimiento','Aplicar entrevista','Guardar resultados','Analizar información'],'El ejemplo presenta las etapas en ese orden.',{items:['Aplicar entrevista','Analizar información','Contactar participante','Guardar resultados','Solicitar consentimiento']}),
    q('85g','8.5','Promedio escolar',4,'fill','El algoritmo de promedios lee tres notas, las suma y divide la suma entre ________.',['3','tres'],'En el ejemplo se calcula promedio <- suma / 3.'),
    q('85h','8.5','Proyecto integrador',5,'mc','En la clasificación del proyecto, ¿qué resultado corresponde a un promedio de 8.5?','Muy Bien','El cuadro del reto clasifica de 8 a 8.9 como “Muy Bien”.',{options:['Muy Bien','Excelente','Bien','Suficiente']})
  ]
};

const app = document.getElementById('app');
const unitNav = document.getElementById('unit-nav');
const breadcrumb = document.getElementById('breadcrumb');
const toastEl = document.getElementById('toast');
let toastTimer;
let currentView = 'home';
let activeTopicId = null;
let topicFilter = 'all';
let flashIndex = 0;
let flashSide = 'front';
let reviewTopicId = null;
let darkMode = false;
let store = loadStore();

function defaultStore(){return {visited:[],seen:{},missed:{},levels:{},stats:{},session:null,theme:'light'};}
function loadStore(){
  try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw)return defaultStore();const parsed=JSON.parse(raw);return {...defaultStore(),...parsed};}
  catch(e){return defaultStore();}
}
function saveStore(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(store));}catch(e){/* La aplicación sigue funcionando si el almacenamiento está bloqueado o lleno. */}}
function esc(value){return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function topicById(id){return TOPICS.find(t=>t.id===id);}
function unitById(id){return UNITS.find(u=>u.id===id);}
function currentLevel(id){return Math.min(5,Math.max(1,Number(store.levels[id]||1)));}
function getStats(id){return store.stats[id]||{attempts:[],best:0,latest:null};}
function classify(score){return score>=85?{label:'Dominado',cls:'green'}:score>=60?{label:'En proceso',cls:'amber'}:{label:'Reforzar',cls:'red'};}
function topicProgress(id){return Math.max(0,Math.min(100,Number(getStats(id).best||0)));}
function unitTopics(unitId){return TOPICS.filter(t=>t.unit===unitId);}
function unitProgress(unitId){const arr=unitTopics(unitId);return arr.length?Math.round(arr.reduce((n,t)=>n+topicProgress(t.id),0)/arr.length):0;}
function showToast(msg){toastEl.textContent=msg;toastEl.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove('show'),2600);}
function setBreadcrumb(value){breadcrumb.textContent=value;}
function renderSide(){
  unitNav.innerHTML=UNITS.map(u=>`<button class="nav-item" data-action="unit" data-unit="${u.id}"><span class="nav-icon">${u.icon}</span>${u.code.replace('UNIDAD ','')} · ${esc(u.title.replace('Interacción y ','').replace('Resolución de ','').replace('Lenguaje algorítmico y ','').slice(0,22))}</button>`).join('');
  document.getElementById('theme-label').textContent=darkMode?'Modo claro':'Modo oscuro';
  document.body.classList.toggle('dark',darkMode);
}
function setActiveNav(action,unit){
  document.querySelectorAll('.main-nav .nav-item,.unit-nav .nav-item').forEach(b=>b.classList.remove('active'));
  const chosen=unit?document.querySelector(`.unit-nav [data-unit="${unit}"]`):document.querySelector(`.main-nav [data-action="${action}"]`);
  if(chosen)chosen.classList.add('active');
}
function renderHome(){
  currentView='home';setBreadcrumb('Tu espacio de estudio');setActiveNav('home');renderSide();
  const studied=store.visited.length;
  const attempts=Object.values(store.stats).reduce((n,s)=>n+(s.attempts?.length||0),0);
  const mastered=TOPICS.filter(t=>topicProgress(t.id)>=85).length;
  const mean=TOPICS.length?Math.round(TOPICS.reduce((n,t)=>n+topicProgress(t.id),0)/TOPICS.length):0;
  const session=store.session;const lastTopic=session?topicById(session.topicId):null;
  app.innerHTML=`
    <section class="hero"><div><div class="eyebrow">TU PLATAFORMA DE APRENDIZAJE</div><h1>Estudia con estrategia.<br>Avanza con confianza.</h1><p>Repasa las Unidades 6, 7 y 8, practica con distintos tipos de preguntas y deja que la dificultad se adapte a tu desempeño.</p><div class="hero-buttons"><button class="btn btn-white" data-action="all-topics">Explorar temario <span>→</span></button><button class="btn btn-ghost" style="color:white;border-color:#ffffff55" data-action="unit" data-unit="u6">Comenzar por Unidad 6</button></div></div><div class="hero-art"><div class="orbit"><div class="orbit-core">✦</div><span class="orbit-dot one">⌘</span><span class="orbit-dot two">✓</span><span class="orbit-dot three">▤</span><span class="orbit-dot four">∑</span></div></div></section>
    <section class="stats-strip">
      <div class="metric-card"><div class="metric-top">TEMAS DISPONIBLES <span class="metric-icon">▤</span></div><div class="metric-value">${TOPICS.length}</div><div class="metric-note">En 3 unidades del documento</div></div>
      <div class="metric-card"><div class="metric-top">TEMAS VISITADOS <span class="metric-icon">◉</span></div><div class="metric-value">${studied}</div><div class="metric-note">De ${TOPICS.length} temas</div></div>
      <div class="metric-card"><div class="metric-top">INTENTOS REALIZADOS <span class="metric-icon">✎</span></div><div class="metric-value">${attempts}</div><div class="metric-note">Prácticas completadas</div></div>
      <div class="metric-card"><div class="metric-top">PROMEDIO DE DOMINIO <span class="metric-icon">↗</span></div><div class="metric-value">${mean}%</div><div class="metric-note">Mejor resultado por tema</div></div>
    </section>
    ${session&&lastTopic?`<section class="panel" style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap"><div><span class="chip">INTENTO EN CURSO</span><h3 style="margin:8px 0 3px">${esc(lastTopic.title)}</h3><p class="muted" style="font-size:10px;margin:0">Pregunta ${Math.min(session.index+1,session.qids.length)} de ${session.qids.length} · Nivel ${session.level} · Puedes continuar donde te quedaste.</p></div><button class="btn btn-primary" data-action="resume">Continuar intento →</button></section>`:''}
    <div class="section-heading"><div><div class="eyebrow">RECORRIDO DE ESTUDIO</div><h2>Explora las unidades</h2><p>Elige una unidad para ver sus temas y comenzar a estudiar.</p></div><button class="text-link" data-action="all-topics">Ver todos los temas →</button></div>
    <section class="unit-grid">${UNITS.map(u=>{const t=unitTopics(u.id);const pct=unitProgress(u.id);return `<article class="unit-card"><div class="unit-card-top"><span class="unit-number">${u.code}</span><span class="unit-symbol">${u.icon}</span></div><h3>${esc(u.title)}</h3><p>${esc(u.description)}</p><div class="unit-progress"><span>${t.length} temas</span><span>${pct}% de mejor desempeño</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div><button class="btn btn-soft btn-small" data-action="unit" data-unit="${u.id}">Abrir unidad →</button></article>`}).join('')}</section>
    <div class="section-heading"><div><div class="eyebrow">SIGUE APRENDIENDO</div><h2>Temas para repasar</h2><p>Accede directamente al resumen o practica preguntas.</p></div></div>
    <div class="topic-list">${TOPICS.slice(0,4).map(topicRow).join('')}</div>
    <div class="section-heading"><div><div class="eyebrow">TU OBJETIVO</div><h2>Progreso de estudio</h2></div><button class="text-link" data-action="stats">Ver estadísticas →</button></div>
    <div class="panel"><div style="display:flex;justify-content:space-between;gap:12px;align-items:center;margin-bottom:8px"><strong style="font-size:12px">Temas dominados</strong><span class="chip green">${mastered} / ${TOPICS.length}</span></div><div class="progress-track" style="height:9px"><div class="progress-fill" style="width:${Math.round(mastered/TOPICS.length*100)}%"></div></div><p class="muted" style="font-size:10px;margin:9px 0 0">Un tema se considera dominado cuando su mejor intento alcanza el 85% o más.</p></div>
  `;
}
function topicRow(t){const score=topicProgress(t.id);const c=score?classify(score):{label:'Sin iniciar',cls:''};return `<article class="topic-row"><div class="topic-index">${t.code}</div><div><h3>${esc(t.title)}</h3><p>${esc(t.subtitle)}</p><div class="progress-track"><div class="progress-fill" style="width:${score}%"></div></div></div><div class="topic-meta"><span class="chip ${c.cls}">${score?c.label:'Nuevo'}</span><div style="margin-top:5px">${score}% · ${currentLevel(t.id)}/5</div><button class="text-link" data-action="study" data-topic="${t.id}">Estudiar →</button></div></article>`;}
function renderTopics(unitId=null){
  currentView='topics';setBreadcrumb(unitId?unitById(unitId).title:'Temario completo');setActiveNav('all-topics',unitId);renderSide();
  const list=unitId?unitTopics(unitId):TOPICS;const title=unitId?unitById(unitId).title:'Todos los temas';const intro=unitId?unitById(unitId).description:'El documento está organizado en tres unidades y quince temas de estudio.';
  app.innerHTML=`<div class="page-title"><div class="eyebrow">TEMARIO INTERACTIVO</div><h1>${esc(title)}</h1><p>${esc(intro)} Cada tarjeta te permite abrir el resumen, consultar tarjetas de memoria y practicar preguntas con dificultad adaptativa.</p></div>
    <div class="filters"><button class="filter-button ${topicFilter==='all'?'active':''}" data-action="filter" data-filter="all">Todos</button><button class="filter-button ${topicFilter==='new'?'active':''}" data-action="filter" data-filter="new">Sin iniciar</button><button class="filter-button ${topicFilter==='reinforce'?'active':''}" data-action="filter" data-filter="reinforce">Por reforzar</button><button class="filter-button ${topicFilter==='mastered'?'active':''}" data-action="filter" data-filter="mastered">Dominados</button></div>
    <section class="topic-grid">${list.filter(t=>topicFilter==='all'||(topicFilter==='new'&&!topicProgress(t.id))||(topicFilter==='reinforce'&&topicProgress(t.id)>0&&topicProgress(t.id)<60)||(topicFilter==='mastered'&&topicProgress(t.id)>=85)).map(t=>{const score=topicProgress(t.id);const status=score?classify(score):{label:'Nuevo',cls:''};return `<article class="topic-card"><div class="topic-card-head"><span class="topic-number">TEMA ${t.code}</span><span class="topic-status">${t.subtopics.length} subtemas</span></div><h3>${esc(t.title)}</h3><p>${esc(t.subtitle)}</p><div class="progress-track"><div class="progress-fill" style="width:${score}%"></div></div><div class="topic-card-foot"><span class="chip ${status.cls}">${status.label}${score?` · ${score}%`:''}</span><button class="btn btn-soft btn-small" data-action="study" data-topic="${t.id}">Estudiar →</button></div></article>`}).join('')}</section>
    ${list.filter(t=>topicFilter==='all'||(topicFilter==='new'&&!topicProgress(t.id))||(topicFilter==='reinforce'&&topicProgress(t.id)>0&&topicProgress(t.id)<60)||(topicFilter==='mastered'&&topicProgress(t.id)>=85)).length===0?`<div class="empty-state" style="margin-top:14px"><div class="empty-icon">✦</div><h3>No hay temas en este filtro</h3><p>Prueba otra categoría para consultar el temario.</p></div>`:''}`;
}
function renderStudy(topicId){
  const t=topicById(topicId);if(!t)return renderTopics();
  currentView='study';activeTopicId=topicId;setBreadcrumb(`${t.code} · ${t.title}`);setActiveNav('all-topics');renderSide();
  if(!store.visited.includes(topicId)){store.visited.push(topicId);saveStore();}
  const subNav=t.subtopics.map((s,i)=>`<button class="${i===0?'active':''}" data-action="jump-sub" data-index="${i}">${esc(s.title)}</button>`).join('');
  const content=t.subtopics.map((s,i)=>`<article class="subtopic-card" id="subtopic-${i}"><h3><span class="key-term">${String(i+1).padStart(2,'0')}.</span> ${esc(s.title)}</h3><p>${esc(s.text)}</p><ul>${s.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></article>`).join('');
  const card=t.cards[flashIndex%t.cards.length];
  app.innerHTML=`<div class="study-layout"><aside class="study-sidebar"><h3>EN ESTE TEMA</h3><div class="study-subnav">${subNav}</div><div style="border-top:1px solid var(--line);margin-top:14px;padding-top:12px"><p class="muted" style="font-size:9px;margin:0 0 8px">Tu nivel actual</p><span class="chip">Nivel ${currentLevel(t.id)} · ${LEVELS[currentLevel(t.id)-1]}</span><div style="margin-top:12px"><div class="progress-track"><div class="progress-fill" style="width:${topicProgress(t.id)}%"></div></div><div class="unit-progress"><span>Mejor resultado</span><span>${topicProgress(t.id)}%</span></div></div></div></aside>
  <div class="study-main"><header class="study-header"><div class="eyebrow">${unitById(t.unit).code} · TEMA ${t.code}</div><h1>${esc(t.title)}</h1><p>${esc(t.subtitle)}</p><div class="source-ref">Referencia: ${esc(t.refs)} del PDF adjunto</div></header>
  <div class="callout" style="margin-bottom:12px"><strong>Objetivo de repaso:</strong> comprende las ideas clave y después ponlas a prueba con preguntas que aumentan o reducen su dificultad según tu desempeño.</div>
  ${content}
  <section class="flashcard-wrap"><div class="section-heading" style="margin:20px 0 10px"><div><div class="eyebrow">MEMORIZA CON TARJETAS</div><h2 style="font-size:16px">Tarjetas de estudio</h2></div><span class="muted" style="font-size:10px">${flashIndex+1} / ${t.cards.length}</span></div><button class="flashcard" data-action="flip-card"><span class="flash-label">${flashSide==='front'?'CONCEPTO':'RESPUESTA'}</span><strong>${esc(flashSide==='front'?card[0]:card[1])}</strong><small>Toca para ${flashSide==='front'?'ver la explicación':'volver al concepto'} ↻</small></button><div class="flash-controls"><button class="btn btn-ghost btn-small" data-action="prev-card">← Anterior</button><button class="btn btn-ghost btn-small" data-action="flip-card">Voltear tarjeta</button><button class="btn btn-ghost btn-small" data-action="next-card">Siguiente →</button></div></section>
  <section class="panel" style="margin-top:18px"><div class="eyebrow">LISTO PARA PRACTICAR</div><h3 style="font-size:17px;margin:5px 0">Comprueba lo que aprendiste</h3><p class="muted" style="font-size:11px;margin:0 0 15px">El intento seleccionará preguntas de este tema, mezclará el orden y ajustará el nivel con base en tus respuestas recientes.</p><div class="hero-buttons"><button class="btn btn-primary" data-action="start-quiz" data-topic="${t.id}">Practicar preguntas →</button><button class="btn btn-ghost" data-action="all-topics">Volver al temario</button></div></section></div></div>`;
}
function shuffle(arr){const out=[...arr];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function buildQuestionSet(topicId){
  const bank=QUESTION_BANK[topicId]||[];const count=Math.min(5,20,bank.length);if(!count)return [];
  const seen=store.seen[topicId]||[];const missed=store.missed[topicId]||[];const level=currentLevel(topicId);
  let available=bank.filter(item=>!seen.includes(item.id));
  if(available.length<count)available=bank.filter(item=>!seen.includes(item.id)).concat(bank.filter(item=>seen.includes(item.id)));
  const subgroups=[...new Set(available.map(x=>x.sub))];let selected=[];
  for(const sub of subgroups){if(selected.length>=count)break;const group=available.filter(x=>x.sub===sub).sort((a,b)=>priority(b)-priority(a));if(group.length)selected.push(group[0]);}
  const remainder=available.filter(x=>!selected.some(y=>y.id===x.id)).sort((a,b)=>priority(b)-priority(a));
  selected=selected.concat(remainder).slice(0,count);
  if(selected.length<count){const rest=bank.filter(x=>!selected.some(y=>y.id===x.id));selected=selected.concat(shuffle(rest)).slice(0,count);}
  function priority(item){return (seen.includes(item.id)?0:100)+(missed.includes(item.id)?30:0)-Math.abs(item.level-level)*14+Math.random()*3;}
  return shuffle(selected).map(item=>({id:item.id,displayOptions:item.options?shuffle(item.options):null,orderedItems:item.items?shuffle(item.items):null}));
}
function startQuiz(topicId){
  const t=topicById(topicId);if(!t)return;
  const qids=buildQuestionSet(topicId);if(!qids.length){showToast('Este tema todavía no tiene preguntas.');return;}
  const previouslySeen=(store.seen[topicId]||[]).length;const total=QUESTION_BANK[topicId].length;
  store.session={topicId,qids,index:0,correct:0,wrong:0,answers:[],recent:[],level:currentLevel(topicId),maxLevel:currentLevel(topicId),answered:false,selectedAnswer:null,matchAnswers:{},startedAt:Date.now()};
  saveStore();currentView='quiz';renderQuiz();
  if(previouslySeen>=total)showToast('Ya repasaste todo el banco: se reutilizarán preguntas con otro orden.');
}
function resumeQuiz(){if(!store.session)return renderHome();currentView='quiz';renderQuiz();}
function getCurrentQuestion(){const s=store.session;if(!s)return null;const entry=s.qids[s.index];return entry?{...QUESTION_BANK[s.topicId].find(qx=>qx.id===entry.id),entry}:null;}
function renderQuiz(){
  const s=store.session;if(!s){renderHome();return;}const t=topicById(s.topicId);const current=getCurrentQuestion();
  setBreadcrumb(`Práctica · ${t.title}`);setActiveNav('all-topics');renderSide();
  if(!current){finishQuiz();return;}
  const total=s.qids.length;const pct=Math.round((s.index+(s.answered?1:0))/total*100);
  const sub=current.sub;const levelLabel=LEVELS[(s.level||1)-1];
  app.innerHTML=`<div class="quiz-shell"><div class="quiz-top"><div><div class="eyebrow">PRÁCTICA ADAPTATIVA · ${esc(t.code)}</div><div class="quiz-title">${esc(t.title)}</div></div><div class="quiz-count">Pregunta ${s.index+1} de ${total}</div></div>
    <div class="quiz-progress"><span style="width:${pct}%"></span></div>
    <div class="quiz-metrics"><span class="chip">Nivel ${s.level} · ${levelLabel}</span><span class="chip green">✓ ${s.correct} aciertos</span><span class="chip red">✕ ${s.wrong} errores</span><span class="chip">${total-s.index-(s.answered?1:0)} restantes</span></div>
    <section class="quiz-question"><div class="question-top"><span class="level-pill">NIVEL ${current.level} · ${LEVELS[current.level-1]}</span><span class="type-pill">${typeLabel(current.type)}</span><span class="type-pill">${esc(sub)}</span></div><h2>${esc(current.prompt)}</h2>
      ${renderQuestionInput(current,s)}
      ${s.answered?`<div class="feedback ${s.lastCorrect?'good':'bad'}"><strong>${s.lastCorrect?'¡Respuesta correcta!':'Vamos a reforzar este concepto'}</strong><p>${esc(current.explanation)}</p>${!s.lastCorrect?`<p><b>Respuesta correcta:</b> ${esc(formatCorrect(current))}</p>`:''}<p><b>Repasa:</b> ${esc(sub)} · ${esc(t.title)}</p></div>`:''}
      <div class="quiz-actions">${!s.answered?`<button class="btn btn-ghost" data-action="exit-quiz">Salir al inicio</button><button class="btn btn-primary" data-action="submit-answer">Comprobar respuesta ✓</button>`:`<button class="btn btn-ghost" data-action="study" data-topic="${t.id}">Repasar resumen</button><button class="btn btn-primary" data-action="next-question">${s.index===total-1?'Ver resultados':'Siguiente pregunta →'}</button>`}</div>
    </section><div style="display:flex;justify-content:space-between;gap:10px;margin-top:12px;flex-wrap:wrap"><span class="muted" style="font-size:9px">La dificultad considera varias respuestas recientes; un solo error no cambia el nivel.</span><button class="text-link" data-action="finish-early">Finalizar intento</button></div></div>`;
  if(current.type==='fill'&&!s.answered){const el=document.getElementById('fill-answer');if(el)el.focus();}
}
function typeLabel(type){return ({mc:'Opción múltiple',tf:'Verdadero o falso',fill:'Completar enunciado',match:'Relacionar conceptos',order:'Ordenar proceso'})[type]||'Pregunta';}
function renderQuestionInput(item,s){
  if(s.answered&&item.type==='fill')return `<div class="text-answer" style="opacity:.8">${esc(s.lastResponse||'Sin respuesta')}</div>`;
  if(item.type==='mc'||item.type==='tf'){
    const opts=item.type==='tf'?['Verdadero','Falso']:(s.qids[s.index].displayOptions||item.options||[]);
    return `<div class="answer-options">${opts.map((opt,i)=>{const selected=s.selectedAnswer===opt;const correct=String(item.answer)===String(opt);let cls=selected?'selected':'';if(s.answered&&correct)cls='correct';else if(s.answered&&selected&&!correct)cls='wrong';return `<button class="answer-option ${cls}" ${s.answered?'disabled':''} data-action="select-option" data-value="${esc(opt)}"><span class="option-letter">${String.fromCharCode(65+i)}</span><span>${esc(opt)}</span>${s.answered&&correct?'<span style="margin-left:auto">✓</span>':''}</button>`}).join('')}</div>`;
  }
  if(item.type==='fill')return `<input id="fill-answer" class="text-answer" type="text" autocomplete="off" placeholder="Escribe tu respuesta aquí" value="${esc(s.lastResponse||'')}">`;
  if(item.type==='match'){
    const rights=shuffleStable(item.pairs.map(p=>p[1]));
    return `<div>${item.pairs.map((p,i)=>`<div class="pair-row"><div class="pair-term">${esc(p[0])}</div><select data-match-left="${i}" ${s.answered?'disabled':''}><option value="">Selecciona una relación</option>${rights.map(v=>`<option value="${esc(v)}" ${s.matchAnswers[i]===v?'selected':''}>${esc(v)}</option>`).join('')}</select></div>`).join('')}</div>`;
  }
  if(item.type==='order'){
    const ordered=s.orderedCurrent||s.qids[s.index].orderedItems;
    return `<div class="order-list">${ordered.map((it,i)=>`<div class="order-item"><span class="option-letter">${i+1}</span><span>${esc(it)}</span><span class="order-buttons"><button class="mini-control" data-action="move-order" data-index="${i}" data-dir="-1" ${s.answered||i===0?'disabled':''} aria-label="Mover arriba">↑</button><button class="mini-control" data-action="move-order" data-index="${i}" data-dir="1" ${s.answered||i===ordered.length-1?'disabled':''} aria-label="Mover abajo">↓</button></span></div>`).join('')}</div>`;
  }
  return '';
}
let stableShuffleCache={};
function shuffleStable(arr){const key=arr.join('|');if(!stableShuffleCache[key])stableShuffleCache[key]=shuffle(arr);return stableShuffleCache[key];}
function normalizeAnswer(value){return String(value??'').trim().toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ');}
function formatCorrect(item){
  if(item.type==='order')return item.answer.join(' → ');
  if(item.type==='match')return item.pairs.map(p=>`${p[0]}: ${p[1]}`).join(' · ');
  if(Array.isArray(item.answer))return item.answer[0];
  return String(item.answer);
}
function getResponse(item,s){
  if(item.type==='mc'||item.type==='tf')return s.selectedAnswer;
  if(item.type==='fill')return document.getElementById('fill-answer')?.value.trim()||'';
  if(item.type==='order')return s.orderedCurrent||s.qids[s.index].orderedItems;
  if(item.type==='match'){
    const response={};item.pairs.forEach((pair,i)=>{const el=document.querySelector(`[data-match-left="${i}"]`);response[pair[0]]=el?.value||'';});return response;
  }
  return null;
}
function isCorrect(item,response){
  if(item.type==='fill')return Array.isArray(item.answer)?item.answer.some(a=>normalizeAnswer(a)===normalizeAnswer(response)):normalizeAnswer(item.answer)===normalizeAnswer(response);
  if(item.type==='order')return Array.isArray(response)&&response.length===item.answer.length&&response.every((x,i)=>x===item.answer[i]);
  if(item.type==='match')return item.pairs.every(p=>response&&response[p[0]]===p[1]);
  return String(response)===String(item.answer);
}
function submitAnswer(){
  const s=store.session;const item=getCurrentQuestion();if(!s||!item||s.answered)return;
  const response=getResponse(item,s);
  if(response===null||response===''||(item.type==='match'&&Object.values(response).some(v=>!v))){showToast('Completa tu respuesta antes de comprobar.');return;}
  const correct=isCorrect(item,response);s.answered=true;s.lastCorrect=correct;s.lastResponse=Array.isArray(response)?response.join(' → '):typeof response==='object'?JSON.stringify(response):response;
  if(correct)s.correct++;else s.wrong++;
  s.answers.push({qid:item.id,correct,response:s.lastResponse,sub:item.sub});
  s.recent.push(correct);if(s.recent.length>5)s.recent.shift();
  store.seen[s.topicId]=Array.from(new Set([...(store.seen[s.topicId]||[]),item.id]));
  if(!correct)store.missed[s.topicId]=Array.from(new Set([...(store.missed[s.topicId]||[]),item.id]));
  else store.missed[s.topicId]=(store.missed[s.topicId]||[]).filter(id=>id!==item.id);
  const previousLevel=s.level;
  if(s.recent.length>=4&&s.answers.length%4===0){const rate=s.recent.filter(Boolean).length/s.recent.length;if(rate>=.8&&s.level<5){s.level++;showToast(`¡Buen rendimiento! Avanzas al nivel ${s.level}.`);}else if(rate<=.4&&s.level>1){s.level--;showToast(`Reforzaremos conceptos: nivel ${s.level}.`);}}
  if(s.level!==previousLevel)retargetNextQuestion(s);
  s.maxLevel=Math.max(s.maxLevel,s.level);store.levels[s.topicId]=s.level;saveStore();renderQuiz();
}
function retargetNextQuestion(s){
  const slot=s.index+1;if(slot>=s.qids.length)return;
  const used=new Set(s.answers.map(a=>a.qid));
  const bank=QUESTION_BANK[s.topicId]||[];
  const pool=bank.filter(item=>!used.has(item.id));
  if(!pool.length)return;
  const missed=store.missed[s.topicId]||[];const seen=store.seen[s.topicId]||[];
  const ranked=[...pool].sort((a,b)=>{
    const score=item=>(Math.abs(item.level-s.level)*-30)+(missed.includes(item.id)?24:0)+(seen.includes(item.id)?-8:12)+Math.random()*2;
    return score(b)-score(a);
  });
  const item=ranked[0];
  if(!item)return;
  s.qids[slot]={id:item.id,displayOptions:item.options?shuffle(item.options):null,orderedItems:item.items?shuffle(item.items):null};
  // Si el intento tuviera más espacios, se dejan las preguntas restantes sin duplicados.
  const already=new Set([...used,item.id]);
  for(let i=slot+1;i<s.qids.length;i++){
    const candidate=ranked.find(x=>!already.has(x.id));if(!candidate)break;
    s.qids[i]={id:candidate.id,displayOptions:candidate.options?shuffle(candidate.options):null,orderedItems:candidate.items?shuffle(candidate.items):null};already.add(candidate.id);
  }
}

function nextQuestion(){const s=store.session;if(!s)return;if(s.index<s.qids.length-1){s.index++;s.answered=false;s.selectedAnswer=null;s.matchAnswers={};s.orderedCurrent=null;s.lastCorrect=null;s.lastResponse='';saveStore();renderQuiz();}else finishQuiz();}
function finishQuiz(){
  const s=store.session;if(!s)return;const total=s.qids.length;const score=total?Math.round(s.correct/total*100):0;const t=topicById(s.topicId);const stats=getStats(s.topicId);const attempts=[...(stats.attempts||[]),{date:Date.now(),score,correct:s.correct,wrong:s.wrong,total,maxLevel:s.maxLevel,answers:s.answers}].slice(-20);
  store.stats[s.topicId]={attempts,best:Math.max(stats.best||0,score),latest:{score,correct:s.correct,wrong:s.wrong,total,maxLevel:s.maxLevel,date:Date.now(),answers:s.answers}};
  store.levels[s.topicId]=s.level;store.session=null;saveStore();currentView='results';renderResults(t.id,score,s.correct,s.wrong,total,s.maxLevel,s.answers);
}
function renderResults(topicId,score,correct,wrong,total,maxLevel,answers){
  const t=topicById(topicId);setBreadcrumb(`Resultados · ${t.title}`);setActiveNav('stats');renderSide();const c=classify(score);
  const bySub={};answers.forEach(a=>{bySub[a.sub]??={right:0,total:0};bySub[a.sub].total++;if(a.correct)bySub[a.sub].right++;});
  const bad=answers.filter(a=>!a.correct);const goodSubs=Object.entries(bySub).filter(([k,v])=>v.right===v.total).map(([k])=>k);const weakSubs=Object.entries(bySub).filter(([k,v])=>v.right<v.total).map(([k])=>k);
  app.innerHTML=`<div class="quiz-shell"><div class="eyebrow">INTENTO COMPLETADO · ${esc(t.code)}</div><section class="result-hero"><div class="score-ring"><strong>${score}%</strong></div><div><span class="chip ${c.cls}">${c.label}</span><h1>${score>=85?'¡Excelente trabajo!':score>=60?'Vas avanzando.':'Vamos paso a paso.'}</h1><p>${score>=85?'Mostraste un dominio sólido de este tema.':score>=60?'Ya reconoces varias ideas; repasa los puntos que fallaste.':'Vuelve al resumen y refuerza los conceptos antes de repetir.'}</p></div></section>
  <div class="result-grid"><div class="result-stat"><strong>${correct}</strong><span>Respuestas correctas</span></div><div class="result-stat"><strong>${wrong}</strong><span>Respuestas incorrectas</span></div><div class="result-stat"><strong>${score}%</strong><span>Calificación del intento</span></div><div class="result-stat"><strong>${maxLevel}/5</strong><span>Nivel máximo alcanzado</span></div></div>
  <div class="two-col"><section class="panel"><h3>Subtemas con mejor desempeño</h3>${goodSubs.length?goodSubs.map(s=>`<p style="font-size:11px;margin:7px 0;color:var(--green)">✓ ${esc(s)}</p>`).join(''):'<p class="muted" style="font-size:10px">No hubo subtemas con todas las respuestas correctas en este intento.</p>'}</section><section class="panel"><h3>Subtemas para reforzar</h3>${weakSubs.length?weakSubs.map(s=>`<p style="font-size:11px;margin:7px 0;color:var(--amber)">↗ ${esc(s)}</p>`).join(''):'<p class="muted" style="font-size:10px">¡No se detectaron errores en los subtemas evaluados!</p>'}</section></div>
  <div class="section-heading" style="margin-top:24px"><div><div class="eyebrow">RETROALIMENTACIÓN</div><h2>Preguntas que puedes repasar</h2></div></div>
  ${bad.length?`<div class="review-list">${bad.map(a=>{const qi=QUESTION_BANK[topicId].find(qx=>qx.id===a.qid);return `<article class="review-item"><h4>${esc(qi.prompt)}</h4><p><b>Tu respuesta:</b> ${esc(a.response)}</p><p><b>Respuesta correcta:</b> ${esc(formatCorrect(qi))}</p><p><b>Explicación:</b> ${esc(qi.explanation)}</p><span class="chip amber">${esc(qi.sub)}</span></article>`}).join('')}</div>`:`<div class="empty-state"><div class="empty-icon">✦</div><h3>¡Sin respuestas falladas!</h3><p>Respondiste correctamente todas las preguntas de este intento.</p></div>`}
  <div class="hero-buttons" style="margin-top:18px"><button class="btn btn-primary" data-action="start-quiz" data-topic="${t.id}">Repetir con otra selección →</button><button class="btn btn-soft" data-action="study" data-topic="${t.id}">Volver al resumen</button><button class="btn btn-ghost" data-action="all-topics">Elegir otro tema</button></div></div>`;
}
function renderStats(){
  currentView='stats';setBreadcrumb('Mi progreso');setActiveNav('stats');renderSide();const attempts=Object.values(store.stats).reduce((n,s)=>n+(s.attempts?.length||0),0);const bestCount=TOPICS.filter(t=>topicProgress(t.id)>=85).length;const reinforcing=TOPICS.filter(t=>topicProgress(t.id)>0&&topicProgress(t.id)<60).length;const avg=TOPICS.length?Math.round(TOPICS.reduce((n,t)=>n+topicProgress(t.id),0)/TOPICS.length):0;
  app.innerHTML=`<div class="page-title"><div class="eyebrow">SEGUIMIENTO PERSONAL</div><h1>Mi progreso</h1><p>Consulta los resultados guardados en este navegador, identifica los temas que dominas y localiza los que necesitan otro repaso.</p></div>
    <div class="stats-strip"><div class="metric-card"><div class="metric-top">INTENTOS <span class="metric-icon">✎</span></div><div class="metric-value">${attempts}</div><div class="metric-note">Cuestionarios terminados</div></div><div class="metric-card"><div class="metric-top">PROMEDIO <span class="metric-icon">↗</span></div><div class="metric-value">${avg}%</div><div class="metric-note">Mejor resultado por tema</div></div><div class="metric-card"><div class="metric-top">DOMINADOS <span class="metric-icon">✓</span></div><div class="metric-value">${bestCount}</div><div class="metric-note">85% o más</div></div><div class="metric-card"><div class="metric-top">POR REFORZAR <span class="metric-icon">↻</span></div><div class="metric-value">${reinforcing}</div><div class="metric-note">Menos de 60%</div></div></div>
    <div class="section-heading"><div><div class="eyebrow">RESULTADOS POR TEMA</div><h2>Tu avance en cada sección</h2><p>La clasificación utiliza el mejor resultado registrado en cada tema.</p></div></div>
    <div class="panel" style="overflow:auto"><table class="progress-table"><thead><tr><th>Tema</th><th>Mejor calificación</th><th>Nivel actual</th><th>Estado</th></tr></thead><tbody>${TOPICS.map(t=>{const s=topicProgress(t.id);const c=s?classify(s):{label:'Sin iniciar',cls:''};const a=getStats(t.id).attempts?.length||0;return `<tr><td><b>${esc(t.code)} · ${esc(t.title)}</b><div class="muted" style="font-size:9px">${a} intento(s)</div><div class="progress-track" style="max-width:240px;margin-top:6px"><div class="progress-fill" style="width:${s}%"></div></div></td><td>${s}%</td><td>${currentLevel(t.id)} · ${LEVELS[currentLevel(t.id)-1]}</td><td><span class="chip ${c.cls}">${c.label}</span></td></tr>`}).join('')}</tbody></table></div>
    <div class="section-heading"><div><div class="eyebrow">CRITERIOS DE DOMINIO</div><h2>¿Cómo se interpreta tu resultado?</h2></div></div><div class="two-col"><div class="panel"><span class="chip green">Dominado · 85–100%</span><p class="muted" style="font-size:11px">El mejor intento del tema alcanzó al menos 85% de respuestas correctas.</p></div><div class="panel"><span class="chip amber">En proceso · 60–84%</span><p class="muted" style="font-size:11px">El mejor intento se encuentra entre 60% y 84%.</p></div><div class="panel"><span class="chip red">Reforzar · 0–59%</span><p class="muted" style="font-size:11px">El tema aún requiere repaso o el resultado más alto fue menor de 60%.</p></div><div class="panel"><span class="chip">Sin iniciar</span><p class="muted" style="font-size:11px">Todavía no se ha completado un intento en ese tema.</p></div></div>
    <div class="panel" style="margin-top:15px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div><h3 style="margin:0 0 4px">Restablecer progreso</h3><p class="muted" style="font-size:10px;margin:0">Borra intentos, niveles, temas visitados y el intento en curso guardados en este navegador.</p></div><button class="btn btn-danger btn-small" data-action="reset-progress">Borrar mi progreso</button></div>`;
}
function handleAction(target){
  const action=target.dataset.action;if(!action)return;
  if(action==='home')return renderHome();
  if(action==='all-topics'){topicFilter='all';return renderTopics();}
  if(action==='stats')return renderStats();
  if(action==='unit'){topicFilter='all';return renderTopics(target.dataset.unit);}
  if(action==='filter'){topicFilter=target.dataset.filter;return renderTopics();}
  if(action==='study'){flashIndex=0;flashSide='front';return renderStudy(target.dataset.topic);}
  if(action==='start-quiz')return startQuiz(target.dataset.topic);
  if(action==='resume')return resumeQuiz();
  if(action==='toggle-theme'){darkMode=!darkMode;store.theme=darkMode?'dark':'light';saveStore();document.body.classList.toggle('dark',darkMode);document.getElementById('theme-label').textContent=darkMode?'Modo claro':'Modo oscuro';return;}
  if(action==='flip-card'){flashSide=flashSide==='front'?'back':'front';return renderStudy(activeTopicId);}
  if(action==='next-card'){const t=topicById(activeTopicId);flashIndex=(flashIndex+1)%t.cards.length;flashSide='front';return renderStudy(activeTopicId);}
  if(action==='prev-card'){const t=topicById(activeTopicId);flashIndex=(flashIndex-1+t.cards.length)%t.cards.length;flashSide='front';return renderStudy(activeTopicId);}
  if(action==='jump-sub'){document.querySelectorAll('.study-subnav button').forEach(b=>b.classList.remove('active'));target.classList.add('active');document.getElementById(`subtopic-${target.dataset.index}`)?.scrollIntoView({behavior:'smooth',block:'start'});return;}
  if(action==='select-option'){if(store.session&&!store.session.answered){store.session.selectedAnswer=target.dataset.value;saveStore();renderQuiz();}return;}
  if(action==='submit-answer')return submitAnswer();
  if(action==='next-question')return nextQuestion();
  if(action==='exit-quiz'){if(confirm('¿Salir del intento? Tu avance quedará guardado y podrás continuar después.'))renderHome();return;}
  if(action==='finish-early'){if(confirm('¿Finalizar el intento con las respuestas registradas hasta ahora?'))finishQuiz();return;}
  if(action==='move-order'){const s=store.session;if(!s||s.answered)return;const item=getCurrentQuestion();const base=s.orderedCurrent||s.qids[s.index].orderedItems;const i=Number(target.dataset.index),j=i+Number(target.dataset.dir);if(j>=0&&j<base.length){const arr=[...base];[arr[i],arr[j]]=[arr[j],arr[i]];s.orderedCurrent=arr;saveStore();renderQuiz();}return;}
  if(action==='reset-progress'){if(confirm('¿Seguro que deseas borrar todo tu progreso guardado en este navegador? Esta acción no se puede deshacer.')){const theme=store.theme;store=defaultStore();store.theme=theme;saveStore();showToast('Progreso borrado.');renderStats();}return;}
}
document.addEventListener('click',e=>{const target=e.target.closest('[data-action]');if(target)handleAction(target);});
app.addEventListener('change',e=>{const el=e.target.closest('[data-match-left]');if(el&&store.session&&!store.session.answered){store.session.matchAnswers[el.dataset.matchLeft]=el.value;saveStore();}});
app.addEventListener('keydown',e=>{if(currentView==='quiz'&&!store.session?.answered&&['1','2','3','4'].includes(e.key)){const buttons=[...document.querySelectorAll('.answer-option')];const item=getCurrentQuestion();if((item?.type==='mc'||item?.type==='tf')&&buttons[Number(e.key)-1])buttons[Number(e.key)-1].click();}if(currentView==='quiz'&&e.key==='Enter'&&store.session?.answered){nextQuestion();}});

// Restaurar preferencia visual y construir la pantalla inicial.
darkMode=store.theme==='dark';renderHome();
