# Prompts formalizados — Chat 01

Se consolidaron las solicitudes relacionadas en cuatro prompts amplios para facilitar su reutilización. Cada uno conserva el objetivo y los requisitos esenciales del chat original, con criterios de aceptación breves.

## Prompt 1 — Crear la base y experiencia de arranque de RetroOS

**Objetivo:** Construir una página web sencilla y ordenada que simule el inicio de un sistema operativo retro.

**Prompt formalizado:**

> Crea una página web con HTML, CSS y JavaScript separados y una estructura clara. Al abrirla, muestra únicamente un botón de encendido centrado. Al pulsarlo, reproduce una animación de arranque inspirada en Windows 98 y luego muestra un escritorio de un sistema operativo ficticio, con estética retro y una interfaz simple, limpia y fácil de ampliar.

**Aceptación:** Los archivos están separados; al cargar solo se ve el botón; al activarlo se muestra la animación y luego el escritorio.

## Prompt 2 — Crear el laboratorio interactivo de los seis pilares

**Objetivo:** Integrar en RetroOS aplicaciones educativas, interactivas y entretenidas que cubran los requisitos de Arquitectura del Computador.

**Prompt formalizado:**

> Añade al escritorio una aplicación interactiva por cada uno de estos seis pilares. Usa los requisitos de la asignatura como guía, explica los conceptos con claridad y permite aprender mediante simulaciones, cálculos, comparaciones o diagnósticos; evita que las aplicaciones sean solo texto estático.
>
> 1. **Evolución y arquitecturas:** compara generaciones desde válvulas de vacío hasta computación cuántica (tecnología, memoria y software) y simula las diferencias entre Von Neumann y Harvard, incluidos sus buses y el cuello de botella.
> 2. **Sistemas numéricos, datos y lógica:** convierte entre decimal, binario, octal y hexadecimal mostrando el procedimiento; compara almacenamiento en base 1024 con transmisión en base 1000 y calcula tiempos de descarga; simula compuertas AND, OR y NOT con un ejemplo aplicado.
> 3. **Placa madre, compatibilidad y buses:** permite armar equipos para perfiles de oficina, gaming y servidor/renderizado con factores de forma, RAM y almacenamiento variados; detecta y justifica incompatibilidades y cuellos de botella; simula buses de datos, direcciones y control y calcula ancho de banda como frecuencia × ancho del bus ÷ 8.
> 4. **CPU y memoria:** anima Fetch–Decode–Execute–Store mostrando Unidad de Control, ALU y registros PC, IR, MAR, MDR y acumulador; calcula latencia RAM con frecuencia efectiva y CAS; simula dirección efectiva indexada y segmento:desplazamiento x86.
> 5. **Almacenamiento, diagnóstico y respaldo:** compara HDD y SSD NAND SLC/MLC/TLC/QLC, retención y Bit Rot; evalúa la regla 3-2-1-1-0; presenta al menos cuatro casos de fallas de hardware para diagnosticar causa raíz y solución.
> 6. **Sistemas operativos:** representa usuario, aplicaciones, sistema operativo, kernel/drivers y hardware; simula llamadas al sistema y diferencia programa de proceso, quanta y memoria virtual; recomienda sistemas operativos y sistemas de archivos para escenarios de escritorio, nube, móvil y sistemas embebidos críticos, justificando la elección.

**Aceptación:** Hay una aplicación identificable para cada pilar; cada una ofrece una actividad práctica y explica sus resultados. No afirmes haber consultado materiales del curso que no estén disponibles y deja el contenido fácil de corregir.

## Prompt 3 — Pulir el escritorio y administrar ventanas

**Objetivo:** Mantener un escritorio limpio y ofrecer un comportamiento de ventanas similar al de un sistema operativo de escritorio.

**Prompt formalizado:**

> Simplifica el escritorio: organiza los iconos en dos columnas, usa un icono claro para “Dentro del SO” y elimina textos grandes o invasivos. Permite abrir varias aplicaciones a la vez, mover sus ventanas y acceder a cada una desde la barra de tareas. Añade controles para minimizar, maximizar/restaurar y cerrar; al restaurar, conserva tamaño y posición anteriores. Permite redimensionar desde bordes y esquinas, muestra los cursores correspondientes y aplica límites mínimos y máximos. Maximizar debe ocupar todo el escritorio; arrastrar una ventana maximizada debe restaurarla y continuar el movimiento. Asegura que las ventanas puedan desplazarse hacia la izquierda y hacia abajo sin perder acceso a su barra de título.

**Aceptación:** Se pueden abrir y alternar varias ventanas, moverlas, redimensionarlas, minimizarlas, restaurarlas, maximizarlas y cerrarlas sin perder su estado ni dejarlas inaccesibles.

## Prompt 4 — Integrar audio y publicar el proyecto

**Objetivo:** Añadir sonidos apropiados, asegurar su funcionamiento local y en GitHub Pages, y publicar los cambios autorizados.

**Prompt formalizado:**

> Integra sonidos en las acciones apropiadas de RetroOS, como inicio, apagado, menú, controles de ventana y resultados de simuladores. Maneja los errores de audio sin interrumpir la interfaz. Comprueba las rutas en GitHub Pages: no solicites archivos que no estén publicados y, si los MP3 no están disponibles, utiliza una alternativa compatible, como tonos generados por el navegador. Evita que la caché mantenga una versión antigua del JavaScript. Corrige también los iconos que no se vean, como el de apagado. Antes de publicar, revisa la rama y los cambios; sube a `main` solo los archivos autorizados y confirma el resultado del despliegue. No publiques audios protegidos ni scripts para descargarlos sin autorización de redistribución.

**Aceptación:** No hay solicitudes 404 de audio en Pages, las acciones siguen funcionando aunque el audio falle, los iconos son visibles y se informa con precisión qué se publicó y qué se excluyó.

---

**Criterio general para futuras iteraciones:** conserva el diseño existente, modifica solo lo necesario, verifica los comportamientos solicitados y reporta cualquier limitación o requisito que dependa de materiales no proporcionados.

## Prompt 5 — Trivia de supervivencia CIH y fondo binario

**Objetivo:** Añadir al escritorio una experiencia de trivia retro inspirada en la historia del virus CIH/Chernobyl y un fondo animado de números binarios.

**Prompt formalizado:**

> Actualiza `NO ABRIR.exe` como un reto interactivo de trivia sobre los seis pilares de Arquitectura del Computador. Usa preguntas de dificultad media, con opciones claras y una explicación breve tras responder. Una respuesta incorrecta debe reducir progresivamente la integridad del escritorio y activar efectos visuales de corrupción; al llegar a cero, muestra un bloqueo ficticio y permite reiniciar/reparar el reto. Una respuesta correcta contiene el incidente y permite continuar. Mientras `NO ABRIR.exe` esté abierto, activa un modo visual verde de alto contraste con columnas animadas de bits a pantalla completa y barra de tareas negra. Bloquea la interacción con el resto del escritorio mientras el reto está activo; al salir, restaura el escritorio habitual.

**Criterio de seguridad y aceptación:** Los efectos se limitan a la página; nunca borran archivos, ejecutan comandos ni alteran el sistema real. El fondo se anima, la trivia cubre varios pilares y el reto puede reiniciarse o cerrarse.

### Cambios realizados

- Se reemplazó el terminal de broma por una trivia con preguntas de arquitectura, sistemas numéricos, hardware, CPU, respaldos y sistemas operativos.
- Las respuestas incorrectas reducen la integridad virtual y activan efectos visuales; el bloqueo es reversible desde la misma aplicación.
- El fondo binario aparece solo mientras `NO ABRIR.exe` está abierto y se restaura al cerrarlo.
- Se mantuvo una salida visible del reto; no se añadió comportamiento destructivo real.
- Se corrigió el fondo: se conserva el escritorio habitual y, durante el reto, se usa un tema verde de alto contraste con barra negra y columnas binarias a pantalla completa.

## Prompt 6 — Modo inmersivo de alto contraste

**Objetivo:** Hacer que la app de trivia se sienta como un takeover visual y que enfoque al participante en el reto.

**Prompt formalizado:**

> Al abrir `NO ABRIR.exe`, reproduce una animación de entrada lenta y por fases que haga visible la carga y los cambios de interfaz. Activa un tema verde de alto contraste y cambia la barra de tareas a negro. Muestra el reto en una ventana, dejando visible el escritorio binario. Mientras el reto está abierto, bloquea la interacción con las demás aplicaciones y controles del escritorio. Retira el botón de salida; permite salir únicamente con `Shift+X` y restaura el escritorio al usar esa combinación.

**Criterio de aceptación:** La animación muestra varias etapas durante unos segundos. La experiencia bloquea las demás interacciones solo durante el reto y `Shift+X` restaura el escritorio. El bloqueo es interno a RetroOS, no permanente ni aplicado al sistema o navegador.

### Cambios realizados

- Se añadió la animación de entrada y el tema verde/negro de alto contraste para el reto.
- La ventana de trivia se muestra en modo ventana sobre el escritorio visible, la barra de tareas se vuelve negra y las demás aplicaciones quedan temporalmente inactivas.
- Se retiró el botón de salida; la única salida del modo de reto dentro de RetroOS es `Shift+X`.
- La entrada ahora muestra varias fases de carga y cambios antes de revelar la trivia.
- Se reconstruyó el renderizado inicial de la app y de cada pregunta, que estaban vacíos en el archivo editado manualmente.
- El modo no se vuelve irreversible: se conserva una salida para impedir un bloqueo persistente del navegador o del equipo.

## Prompt 8 — Transición lenta y daño visual de iconos

**Objetivo:** Hacer más gradual el cambio del escritorio a la trivia y mostrar sus efectos sobre el fondo y los iconos.

**Prompt formalizado:**

> Al abrir `NO ABRIR.exe`, muestra primero una ventana de terminal con muchas líneas de estado ficticias. Durante esa fase, no muestres ni la trivia ni el fondo binario. Cuando termine la salida del terminal, activa el fondo binario y revela la trivia en una ventana normal. Las respuestas incorrectas deben dañar visualmente, de forma progresiva, los iconos del escritorio; al cerrar el reto, restaura todos los iconos y el escritorio.

**Criterio de aceptación:** La transición dura aproximadamente cinco segundos; la app no ocupa toda la pantalla; el fondo sigue visible alrededor de la ventana y el daño de iconos se revierte al reiniciar o salir con `Shift+X`.

### Cambios realizados

- La transición ahora dura cinco segundos y muestra instrucciones de terminal progresivamente.
- Durante la terminal se mantienen ocultos la trivia y el fondo binario; al terminar, se activa el fondo y aparece la trivia.
- El popup de fases se sustituyó por una terminal con líneas de estado ficticias que aparecen progresivamente.
- La trivia aparece en una ventana centrada; el fondo binario y los iconos permanecen visibles alrededor.
- Las respuestas incorrectas desvanecen y distorsionan progresivamente iconos; una respuesta correcta puede recuperar parte de ellos.
- Al reiniciar o salir con `Shift+X`, los iconos vuelven a su estado normal.

## Prompt 9 — Temporizador y limpieza de la trivia

**Objetivo:** Añadir presión de tiempo progresiva y simplificar la presentación de las preguntas.

**Prompt formalizado:**

> Da a cada pregunta un tiempo para responder: empieza con 20 segundos y reduce gradualmente hasta 6 segundos en la pregunta 14; después permanece en 6 segundos. Si el tiempo se agota, no penalices ni dañes iconos: muestra un mensaje y permite continuar. Centra las opciones de respuesta, elimina la barra y el indicador visible de integridad, y mantén la interfaz limpia.

**Criterio de aceptación:** La cuenta regresiva se reinicia por pregunta y sigue la curva especificada; el vencimiento no modifica la integridad del juego; las opciones están centradas y no se muestra la integridad.

## Prompt 10 — Introducción y música para la trivia

**Objetivo:** Presentar el reto con humor y ambientar la trivia con música en bucle.

**Prompt formalizado:**

> Antes de comenzar la trivia de `NO ABRIR.exe`, muestra una introducción breve y juguetona que explique que el PC virtual está en juego. Incluye un botón «Presiona para continuar»; al pulsarlo, inicia la trivia y reproduce `assets/ago2.mp3` en bucle como música de fondo. Detén la música al salir del reto.

**Criterio de aceptación:** La introducción aparece antes de la primera pregunta; la música comienza tras la interacción del usuario, continúa en bucle durante la trivia y se detiene al cerrar el reto. Aclara en el texto que la consecuencia es solo virtual.

## Prompt 7 — Integrar visualmente el icono de NO ABRIR.exe

**Objetivo:** Evitar que el icono del reto destaque de forma exagerada en el escritorio.

**Prompt formalizado:**

> Haz que el icono de `NO ABRIR.exe` use el mismo tamaño, posición, fondo y estilo que los demás iconos del escritorio. Quita el marco, el color y la animación especiales, conservando su símbolo y su etiqueta.

**Criterio de aceptación:** El icono queda integrado en la cuadrícula normal y mantiene su funcionalidad.

## Prompt 11 — Corregir audio, ritmo y centrado de la trivia

**Objetivo:** Asegurar la reproducción de la música local y en GitHub Pages, y hacer la trivia más ágil y legible.

**Prompt formalizado:**

> Declara `assets/ago2.mp3` como pista de audio en `index.html` con una ruta relativa que también funcione bajo el subdirectorio de GitHub Pages. Inicia el audio en bucle al pulsar «Presiona para continuar» y detenlo al salir; informa si no puede cargarse. Haz más sencillas las primeras preguntas y aleatoriza las restantes. Reduce las explicaciones a frases muy cortas, juguetonas y centradas. Centra el título, preguntas, temporizador, respuestas, mensajes y botones de `NO ABRIR.exe`.

**Criterio de aceptación:** El audio puede reproducirse al iniciar la trivia tanto en local como en Pages; las primeras preguntas son fáciles, las respuestas no interrumpen el ritmo y todos los elementos de la interfaz quedan centrados.

## Prompt 12 — Iniciar música desde la introducción

**Objetivo:** Evitar que la música empiece después de las instrucciones iniciales.

**Prompt formalizado:**

> Inicia la música al abrir `NO ABRIR.exe`, con la interacción que lanza el reto, para que ya suene durante la terminal y siga mientras se muestran la introducción y las instrucciones. Al pulsar «Presiona para continuar», no reinicies la pista; mantenla en bucle hasta salir del reto.

**Criterio de aceptación:** La música avanza antes de que aparezca la introducción, sigue avanzando al comenzar la trivia y se detiene al salir.

## Prompt 17 — Simplificación pedagógica sin perder requisitos

**Objetivo:** Hacer más defendibles los módulos de primer nivel sin reducir la cobertura ni la exactitud.

**Prompt formalizado:**

> Conserva los seis pilares, sus interacciones y todos los cálculos exigidos. Presenta la memoria como una estimación de latencia CAS, no como latencia total; muestra la retención NAND como tendencia educativa de riesgo bajo, medio o alto, no como predicción de vida útil; y explica la llamada al sistema con el flujo aplicación → SO/kernel → driver → hardware → respuesta, sin nombres de API. Acorta las explicaciones largas sin cambiar fórmulas, controles ni comportamiento.

**Criterio de aceptación:** Se mantienen los requisitos de la rúbrica y los controles actuales; los textos distinguen claramente estimación, simulación educativa y funcionamiento real.

## Prompt 16 — Juego arcade de bloques y música propia

**Objetivo:** Añadir una aplicación de puzle independiente con piezas descendentes y su propia banda sonora.

**Prompt formalizado:**

> Añade al escritorio y al menú Inicio una aplicación arcade independiente de bloques descendentes. Implementa un puzle original: mover y girar figuras, completar filas, sumar puntos y poder pausar o reiniciar. Usa `assets/teto.mp3` en bucle al abrir la aplicación; detén la música al cerrarla y muestra un estado accesible si el audio no se puede reproducir. Adapta el tablero y los controles a pantallas pequeñas.

**Criterio de aceptación:** La aplicación se puede abrir por separado, permite jugar con teclado y controles en pantalla, y reproduce la pista local en bucle mientras está abierta.

## Prompt 15 — Tres fallos y 20 preguntas

**Objetivo:** Ampliar el reto y preparar un punto de extensión para su futura secuencia final.

**Prompt formalizado:**

> Amplía la trivia a 20 preguntas, presentadas una sola vez por partida. Termina el reto después de tres respuestas incorrectas; si se agota el tiempo sin responder, cuenta como un fallo bajo la misma lógica, sin mostrar al jugador un aviso ni un contador específico de strikes. Deja el cierre por tres fallos localizado en una función dedicada para poder ampliarlo después.

**Criterio de aceptación:** Se muestran hasta 20 preguntas; tres respuestas incorrectas o expiraciones terminan la partida, y la secuencia de cierre queda aislada para extenderla más adelante.

## Prompt 14 — Separar el icono y normalizar sonidos

**Objetivo:** Destacar el acceso al reto y mantener niveles de audio audibles y consistentes.

**Prompt formalizado:**

> Coloca `NO ABRIR.exe` en la esquina inferior derecha del escritorio, separado de los demás iconos y sin cambiar su estilo. Normaliza los niveles de todos los MP3 del proyecto y ajusta los volúmenes del reproductor y los tonos de respaldo para que se escuchen de forma consistente en la página local y en GitHub Pages. Actualiza las rutas versionadas para evitar que la caché use audios anteriores.

**Criterio de aceptación:** El icono queda en la esquina inferior derecha, encima de la barra de tareas; los sonidos tienen niveles uniformes y los nuevos archivos se cargan tanto en local como en Pages.

## Prompt 13 — Barra de tiempo y avance automático

**Objetivo:** Dar tensión visual a cada pregunta y mantener el ritmo sin pausas manuales.

**Prompt formalizado:**

> Sustituye el contador numérico por una barra de tiempo minimalista que se vacíe durante cada pregunta. Al responder o agotarse el tiempo, muestra el resultado con una segunda cuenta visual de 3 segundos y avanza automáticamente al terminar, sin pedir que se pulse «Siguiente pregunta». Conserva la opción de reparar si se agota la integridad virtual.

**Criterio de aceptación:** La barra de pregunta refleja el tiempo disponible; el resultado permanece visible durante 3 segundos con su propia barra y luego avanza solo. No aparece el botón «Siguiente pregunta».

## Prompt 18 — Finales visuales de la trivia

**Objetivo:** Añadir dos desenlaces visuales distintos al reto según el resultado de la trivia.

**Prompt formalizado:**

> Conserva la partida de 20 preguntas y cuenta tanto una respuesta incorrecta como el vencimiento del tiempo como un strike. Al llegar a tres strikes antes de completar la trivia, detén la música y silencia todos los efectos de audio durante el final; daña visualmente solo tres iconos y muestra una secuencia intensa, rápida y temblorosa de terminales ficticias que termina en una pantalla negra. Si completa las 20 preguntas, felicita primero al jugador y luego muestra un terminal veloz con la broma «Te engañé» antes de llegar también a la pantalla negra. Deja los dos desenlaces diferenciados y localizados para poder extenderlos más adelante.

**Criterio de seguridad y aceptación:** Los finales son únicamente efectos dentro de la página web: no borran archivos ni alteran ni bloquean el sistema real. `Shift+X` permite salir del simulador incluso desde la pantalla negra.

## Prompt 19 — Exploración 3D de la habitación de reparación

**Objetivo:** Convertir el apagado visual del equipo en una transición hacia una habitación retro explorable.

**Prompt formalizado:**

> Después del apagado virtual, mantén la pantalla negra brevemente y realiza una transición suave que se aleje desde el monitor apagado hacia la habitación retro, terminando en la silla y mirando de frente al monitor. Renderiza el espacio en un canvas WebGL con geometría 3D real y coordenadas consistentes: una computadora antigua —monitor CRT apagado y negro, torre, teclado y mouse—, muebles y decoración de época. El cuerpo, cuello y base del monitor deben conectarse sin intersecciones; teclado y mouse deben quedar completamente por encima de la mesa y dentro de su superficie. Muestra «Presiona ESPACIO para levantarte de la silla»; después habilita el movimiento continuo por la habitación con W, A, S y D, y la orientación con el mouse en ejes naturales. Permite usar Shift+H desde la pantalla inicial para saltar directamente a la transición 3D durante la depuración. Mantén la escena y el audio de fondo en silencio, añade controles táctiles básicos y permite abandonar la escena de forma segura.

**Criterio de seguridad y aceptación:** La habitación es una escena local de la página; no usa cámara real, no requiere dependencias externas ni interactúa con el sistema operativo. Se accede a ella después del final negro y puede recorrerse por teclado o controles táctiles.

## Prompt 20 — Sonido glitch del final de tres strikes

**Objetivo:** Dar sonido al hackeo ficticio sin mantener música durante la escena de fallo.

**Prompt formalizado:**

> Al llegar a tres strikes, conserva silenciadas las pistas musicales y los efectos normales, pero reproduce pulsos breves y repetidos de sonido glitch mientras aparecen los terminales de fallo. Detén esos pulsos al llegar a la pantalla negra y mantén en silencio la habitación 3D posterior.

**Criterio de aceptación:** El glitch solo se oye durante el final de fallo; el final de victoria y la habitación no inician ese sonido.

## Prompt 21 — Inspección e interacción con el ordenador 3D

**Objetivo:** Convertir el PC de la habitación en un objeto inspeccionable e interactivo.

**Prompt formalizado:**

> Oculta la guía WASD al primer movimiento. Permite mantener el botón derecho para bajar suavemente el punto de vista y revisar el equipo. Haz seleccionables por separado el CPU (torre) y el monitor: contornea solo el objeto apuntado y muestra su acción. Al interactuar con E, el monitor debe responder que ya está encendido; el CPU debe responder «Parece que algo está mal... Intenta hacer una revisión más detallada». El equipo está averiado, así que no debe encenderse ni cambiar su estado visual. Mejora la iluminación del entorno 3D con luz ambiental y tonos cálidos, conservando el estilo retro y los controles existentes.

**Criterio de aceptación:** La ayuda desaparece al comenzar a moverse; la inspección con botón derecho se interpola; CPU y monitor se seleccionan por separado y muestran sus respuestas correspondientes sin alterar el estado de encendido.

## Prompt 22 — Reparación del disco y recuperación de RetroOS

**Objetivo:** Introducir una misión educativa de reparación sin dependencias ni inventario.

**Prompt formalizado:**

> Conserva la habitación y sus controles. Guía al jugador para examinar el gabinete, abrir su tapa, identificar el disco corrupto, recoger el repuesto RetroOS, instalarlo, cerrar el gabinete y encender el computador. Muestra el disco en la mano al recogerlo y sustituye visualmente el disco dañado al instalarlo. Reutiliza el arranque existente y mantén la misión limitada a la simulación web.

**Criterio de aceptación:** Cada paso requiere el anterior, los objetivos se actualizan, los discos tienen etiquetas visibles y el botón de encendido inicia el arranque existente solo tras instalar el repuesto y cerrar la tapa.
