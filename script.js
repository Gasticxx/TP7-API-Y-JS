//  El navegador lee el HTML de arriba hacia abajo.
//  Si JavaScript intenta tocar un elemento (por ejemplo el botón)
//  antes de que ese elemento exista en la página, da error.
//  $(document).ready( función ) le dice a jQuery:
//  "Esperá hasta que el HTML esté completamente cargado, y DESPUÉS
//   ejecutá el código que está adentro."
//  La sintaxis:
//    $( ... )  →  función de jQuery. El $ es simplemente el nombre abreviado de la librería jQuery.
//    document  →  representa todo el documento HTML cargado.
//    .ready()  →  método de jQuery que espera que el DOM esté listo.
//    function(){ } →  función anónima (sin nombre) que se ejecuta adentro.
$(document).ready(function() {
    //  EVENT LISTENER — Escuchar el clic del botón "Buscar"
    //  $('#btnBuscar')
    //    El símbolo # indica que buscamos por ID= Es igual que document.getElementById('btnBuscar') en JS puro,
    //    pero más corto gracias a jQuery.
    //    Ejemplo comparativo:
    //      JS puro:  document.getElementById('btnBuscar')
    //      jQuery:   $('#btnBuscar')
    //  .on('click', function() { ... })
    //    .on() es el método de jQuery para escuchar eventos.
    //    'click' → tipo de evento: cuando el usuario hace clic.
    //    function() { ... } → qué hacer cuando ocurre ese clic.
    $('#btnBuscar').on('click', function() {
        buscarPersonaje();
    });
    //  EVENT LISTENER — Escuchar la tecla Enter en el input
    //  'keypress' → evento que se dispara cada vez que el usuario presiona una tecla mientras el input está enfocado.
    //  function(event) → la función recibe como parámetro el objeto 'event', que contiene información sobre el evento ocurrido,incluyendo qué tecla se presionó.
    //  event.which === 13 .which → propiedad del evento que devuelve el código numérico de la tecla presionada.
    //    13 → es el código de la tecla Enter en el estándar de teclados.
    //    === → comparación estricta (compara valor Y tipo de dato).
    //          Es más segura que == (doble igual), que solo compara valor.
    //    Ejemplo: '13' == 13 → true (doble igual los convierte)
    //             '13' === 13 → false (triple igual, diferente tipo)
    $('#busqueda').on('keypress', function(event) {
        if (event.which === 13) {
            buscarPersonaje();
        }
    });

}); // Fin de $(document).ready()
//  FUNCIÓN: buscarPersonaje()
//  Es la función "controladora". Coordina todo:
//  1. Lee lo que escribió el usuario
//  2. Valida que no esté vacío
//  3. Decide si buscar por ID o por nombre
function buscarPersonaje() {
    //  LEER EL VALOR DEL INPUT
    //  $('#busqueda')  → selecciona el elemento con id="busqueda" (el input)
    //  .val()          → método de jQuery para leer el valor de un input.
    //                    Es equivalente a document.getElementById('busqueda').value
    //  .trim()         → método de JavaScript que elimina los espacios en blanco al inicio y al final de lcadena.
    //  Diferencia const / let / var:
    //    const → no se puede reasignar. Recomendado cuando el valor es fijo.
    //    let   → se puede reasignar. Recomendado cuando el valor puede cambiar.
    //    var   → forma antigua, tiene comportamientos raros. Evitar en código moderno.
    const valor = $('#busqueda').val().trim();
    //  SELECCIONAR EL CONTENEDOR DE RESULTADOS
    //  $('#resultado') selecciona el <div id="resultado"> del HTML.
    //  Lo guardamos en una variable para no tener que escribir
    const divResultado = $('#resultado');
    //  VALIDACIÓN: campo vacío
    //  .html(`...`) → método de jQuery equivalente a .innerHTML en JS puro. Permite escribir HTML dentro del div seleccionado.Es decir, REEMPLAZA todo el contenido actual del div con el nuevo HTML que le pasamos.
    //    Ejemplo comparativo:
    //      JS puro:  document.getElementById('resultado').innerHTML = '<p>Hola</p>'
    //      jQuery:   $('#resultado').html('<p>Hola</p>')
    //  Template literals (acento grave ` `):
    //    Permiten escribir HTML multilínea sin concatenar con +.
    //    También permiten insertar variables con ${ variable }.
    //    Ejemplo:
    //      Sin template literal: '<div>' + nombre + '</div>'
    //      Con template literal: `<div>${nombre}</div>`
    //    Son MUCHO más cómodos para escribir HTML largo.
    //  return → detiene la ejecución de la función aquí mismo.
    //    Sin el return, el código seguiría ejecutándose hacia abajo
    //    aunque el campo esté vacío. El return actúa como un "corte".
    if (valor === '') {
        divResultado.html(`
            <div class="col-12 text-center">
                <div class="msg-box">
                    <span class="msg-icon">⚠️</span>
                    <span class="msg-texto">Por favor, ingresá un nombre o un ID</span>
                </div>
            </div>
        `);
        return;
    }
    //  DETECCIÓN: ¿es número o texto?
    //  Llamamos a nuestra función auxiliar esNumero(valor).
    //  Si devuelve true → buscar por ID.
    //  Si devuelve false → buscar por nombre.
    if (esNumero(valor)) {
        buscarPorID(valor);
    } else {
        buscarPorNombre(valor);
    }
}
//  FUNCIÓN AUXILIAR: esNumero(valor)
//  Recibe un valor (string) y devuelve true o false.
//  Es lo que se llama una función "helper" o auxiliar:
//  hace una sola tarea pequeña y específica.
//  isNaN(valor)
//    isNaN = "is Not a Number" (¿es NOT un número?)
//    isNaN('Rick')  → true  (Rick no es un número)
//    isNaN('42')    → false (42 sí es un número, aunque sea string)
//    isNaN('')      → false (ojo: cadena vacía es problemática)
//  !isNaN(valor)
//    El ! (signo de admiración) invierte el resultado booleano.
//    !true → false  /  !false → true
//    Entonces !isNaN(valor) nos dice: "¿ES un número?"
//  && → operador lógico AND. Ambas condiciones deben ser true.
//    !isNaN(valor) && valor !== ''
//    Significa: "es un número Y ADEMÁS no está vacío"
//    El chequeo de valor !== '' cubre el caso borde de isNaN('')
//  @param {string} valor — notación JSDoc: documenta los parámetros.
//  @returns {boolean}    — indica qué tipo de dato devuelve la función.
// ─────────────────────────────────────────────────────────────
function esNumero(valor) {
    return !isNaN(valor) && valor !== '';
}
//  FUNCIÓN: buscarPorID(id)
//  Arma la URL con el ID y hace la petición a la API.
//  Template literal para armar la URL:
//    const url = `https://rickandmortyapi.com/api/character/${id}`;
//    Si id = 1, la URL resultante es:
//    "https://rickandmortyapi.com/api/character/1"
//    El ${id} se reemplaza por el valor de la variable id.
function buscarPorID(id) {
    const url = `https://rickandmortyapi.com/api/character/${id}`;
    hacerPeticion(url);
}
//  FUNCIÓN: buscarPorNombre(nombre)
//  encodeURIComponent(nombre)
//    Las URLs no pueden tener ciertos caracteres especiales como
//    espacios, tildes, ñ, etc. directamente.
//    encodeURIComponent convierte esos caracteres a formato URL.
//    Ejemplos:
//      encodeURIComponent('Rick Sanchez') → 'Rick%20Sanchez'
//      encodeURIComponent('Morty')        → 'Morty'
//      encodeURIComponent('ñoño')         → '%C3%B1o%C3%B1o'
//    Sin esto, nombres con espacios o tildes generarían URLs rotas.
function buscarPorNombre(nombre) {
    const url = `https://rickandmortyapi.com/api/character/?name=${encodeURIComponent(nombre)}`;
    hacerPeticion(url, false); // false indica que es búsqueda por nombre
}
//  FUNCIÓN CENTRAL: hacerPeticion(url, esPorId)
//  Esta función maneja toda la comunicación con la API.
//  Recibe la URL ya armada y sabe si busca por ID o por nombre.
//  esPorId = true  → La API devuelve UN personaje directamente.
//  esPorId = false → La API devuelve una lista en data.results[].
//  El parámetro esPorId tiene un valor por defecto: true
//  Sintaxis: function hacerPeticion(url, esPorId = true)
//    Si llamamos hacerPeticion(url) sin el segundo argumento,
//    esPorId vale automáticamente true.
//    Solo buscarPorNombre lo llama con false explícitamente.
function hacerPeticion(url, esPorId = true) {
    //  MOSTRAR SPINNER MIENTRAS CARGA
    //  Mientras esperamos la respuesta de la API, mostramos
    //  un indicador de carga (spinner). Esto da feedback visual
    //  al usuario de que algo está pasando.
    //  El spinner es un componente de Bootstrap: la clase
    //  "spinner-border" crea la animación de carga automáticamente.
    //  role="status" es para accesibilidad (lectores de pantalla).
    //  visually-hidden → clase Bootstrap que oculta el texto
    //    visualmente pero lo mantiene para lectores de pantalla.
    $('#resultado').html(`
        <div class="col-12 text-center py-4">
            <div class="spinner-border text-success" role="status">
                <span class="visually-hidden">Cargando...</span>
            </div>
        </div>
    `);
    //  fetch(url) — PETICIÓN HTTP A LA API
    //
    //  fetch es una función nativa de JavaScript (no de jQuery)
    //  que realiza peticiones de red (HTTP request).
    //  Piensa en fetch como "buscar algo en internet desde el código".
    //
    //  fetch devuelve una PROMESA (Promise).
    //  Una promesa es como un "vale" o "ticket": representa una
    //  operación que todavía no terminó pero que va a terminar
    //  en algún momento (puede salir bien o mal).
    //
    //  El flujo completo es:
    //    fetch(url)         → hace la petición, devuelve promesa
    //    .then(response =>  → cuando llega la respuesta (éxito)
    //    .then(data =>      → cuando se convierte a JSON (éxito)
    //    .catch(error =>    → si algo sale mal en cualquier paso
    //
    //  FLECHA GRUESA (=>): función flecha (arrow function)
    //    Es una forma más corta de escribir una función.
    //    Forma larga:   .then(function(response) { ... })
    //    Forma flecha:  .then(response => { ... })
    //    Son equivalentes. La flecha es más compacta.
    //    Si la función tiene una sola línea, también se pueden
    //    omitir las llaves: .then(response => response.json())
    // ─────────────────────────────────────────────────────────
    fetch(url)

        // ─────────────────────────────────────────────────────
        //  PRIMER .then() — Verificar que la respuesta fue OK
        //
        //  response → objeto con la respuesta HTTP cruda.
        //  response.ok → propiedad booleana: true si el status
        //    HTTP está entre 200 y 299 (respuesta exitosa).
        //    Si la API devuelve 404 (no encontrado), ok = false.
        //
        //  if (!response.ok) → si NO fue exitosa...
        //    throw new Error('mensaje')
        //    throw → lanza un error intencionalmente.
        //    Esto interrumpe el flujo normal y salta directamente
        //    al bloque .catch() que está más abajo.
        //    new Error('texto') → crea un objeto Error con un mensaje.
        //
        //  return response.json()
        //    .json() → convierte la respuesta de texto crudo a un
        //    objeto JavaScript utilizable. También devuelve una promesa,
        //    por eso la cadena puede continuar con otro .then().
        // ─────────────────────────────────────────────────────
        .then(response => {
            if (!response.ok) {
                throw new Error('Personaje no encontrado');
            }
            return response.json();
        })

        // ─────────────────────────────────────────────────────
        //  SEGUNDO .then() — Trabajar con los datos ya como JSON
        //
        //  data → objeto JavaScript con los datos de la API.
        //  Ya podemos acceder a sus propiedades con el punto:
        //    data.name, data.status, data.image, etc.
        //
        //  Para búsqueda por NOMBRE, la API devuelve:
        //    data = { results: [ personaje1, personaje2, ... ] }
        //  Entonces el primer resultado es data.results[0]
        //  Los corchetes [0] acceden al índice 0 (el primero)
        //  de un array (lista). Los arrays empiezan en 0, no en 1.
        //    data.results[0]  → primer personaje
        //    data.results[1]  → segundo personaje
        //    data.results[99] → centésimo personaje
        //
        //  Para búsqueda por ID, la API devuelve el personaje
        //  directamente: data = { name: ..., status: ... }
        // ─────────────────────────────────────────────────────
        .then(data => {

            // Determinar qué personaje mostrar según tipo de búsqueda
            if (esPorId) {
                // Búsqueda por ID: data ES el personaje
                mostrarCard(data);
            } else {
                // Búsqueda por nombre: data.results es el array de personajes
                // Verificamos que la lista no esté vacía antes de acceder a [0]
                if (!data.results || data.results.length === 0) {
                    throw new Error('Personaje no encontrado');
                }
                // Mostramos solo el primero (índice 0)
                mostrarCard(data.results[0]);
            }
        })
        // ─────────────────────────────────────────────────────
        //  .catch() — Manejo de errores
        //
        //  Se ejecuta si en cualquier .then() anterior se lanzó
        //  un error (con throw) o si hubo un problema de red.
        //
        //  error → objeto con información del error ocurrido.
        //  error.message → el mensaje de texto del error.
        //
        //  Aquí mostramos un mensaje amigable al usuario en lugar
        //  de dejar que el error rompa silenciosamente la página.
        // ─────────────────────────────────────────────────────
        .catch(error => {
            $('#resultado').html(`
                <div class="col-12 text-center">
                    <div class="msg-box">
                        <span class="msg-icon">🔍</span>
                        <span class="msg-texto">Personaje no encontrado</span>
                        <span class="msg-sub">Revisá el nombre o el ID e intentá de nuevo</span>
                    </div>
                </div>
            `);
        });
}
//  FUNCIÓN: mostrarCard(personaje)
//
//  Recibe el objeto personaje y construye el HTML de la card
//  para mostrarlo en el div#resultado.
//
//  El objeto 'personaje' tiene esta estructura (según la API):
//  {
//    id: 1,
//    name: "Rick Sanchez",
//    status: "Alive",       ← puede ser "Alive", "Dead" o "unknown"
//    species: "Human",
//    image: "https://...", ← URL de la imagen
//    location: {
//      name: "Citadel of Ricks"
//    },
//    origin: {
//      name: "Earth"
//    }
//  }
//
//  Accedemos a cada campo con el punto:
//    personaje.name     → "Rick Sanchez"
//    personaje.status   → "Alive"
//    personaje.location.name → "Citadel of Ricks"
//    (location es un objeto adentro del objeto personaje,
//     por eso usamos dos puntos: personaje.location.name)
// ─────────────────────────────────────────────────────────────
function mostrarCard(personaje) {
    // ─────────────────────────────────────────────────────────
    //  DETERMINAR LA CLASE CSS SEGÚN EL ESTADO DEL PERSONAJE
    //
    //  personaje.status puede ser: "Alive", "Dead" o "unknown"
    //  Necesitamos convertirlo a una clase CSS en minúscula:
    //    "Alive"   → clase "alive"   (borde verde, badge verde)
    //    "Dead"    → clase "dead"    (borde rojo, badge rojo)
    //    "unknown" → clase "unknown" (borde gris, badge gris)
    //
    //  .toLowerCase() → método de String que convierte todo a minúsculas.
    //    "Alive".toLowerCase()   → "alive"
    //    "Dead".toLowerCase()    → "dead"
    //    "Unknown".toLowerCase() → "unknown"
    //
    //  Guardamos el resultado en la variable 'statusClass'.
    //  Esta variable se va a insertar en el HTML con ${statusClass}
    //  para aplicar la clase CSS correcta a la card y al badge.
    // ─────────────────────────────────────────────────────────
    const statusClass = personaje.status.toLowerCase();
    //  CONSTRUIR EL HTML DE LA CARD
    //
    //  Usamos un template literal (comillas invertidas ` `) para
    //  escribir el HTML multilínea de forma legible.
    //
    //  Cada ${...} inserta dinámicamente el valor de una variable:
    //    ${personaje.name}        → nombre del personaje
    //    ${personaje.image}       → URL de la imagen
    //    ${personaje.status}      → "Alive", "Dead" o "unknown"
    //    ${statusClass}           → "alive", "dead" o "unknown"
    //    ${personaje.species}     → especie del personaje
    //    ${personaje.location.name} → última ubicación conocida
    //
    //  ESTRUCTURA DEL HTML DE LA CARD:
    //    col-md-6 → columna Bootstrap (la mitad del ancho en desktop)
    //    personaje-card ${statusClass} → clase base + clase de color
    //      Ejemplo: "personaje-card alive" o "personaje-card dead"
    //      Esto aplica el borde de color correcto desde styles.css.
    //    badge-estado badge-${statusClass}
    //      Ejemplo: "badge-estado badge-alive" o "badge-estado badge-dead"
    //      Aplica el color de fondo correcto al badge.
    //    info-row → fila de información con borde separador
    //    info-label → etiqueta pequeña en gris (ej: "ESPECIE")
    //    info-value → valor en negrita (ej: "Human")
    // ─────────────────────────────────────────────────────────
    const cardHTML = `
        <div class="col-md-6 d-flex justify-content-center">
            <div class="personaje-card ${statusClass}">

                <!-- Imagen del personaje -->
                <img
                    src="${personaje.image}"
                    alt="Imagen de ${personaje.name}"
                    class="card-img-personaje"
                >

                <!-- Cuerpo de la card con la información -->
                <div class="card-body-rm">

                    <!-- Nombre del personaje -->
                    <h2 class="card-nombre">${personaje.name}</h2>

                    <!--
                        Badge de estado: pastilla de color con el estado.
                        Nota cómo se combinan dos clases CSS:
                        - badge-estado → estilos base del badge (padding, border-radius, etc.)
                        - badge-${statusClass} → color de fondo según el estado
                        Resultado ejemplo: class="badge-estado badge-alive"
                    -->
                    <span class="badge-estado badge-${statusClass} mb-3">
                        ${personaje.status}
                    </span>

                    <!-- Fila: Especie -->
                    <div class="info-row">
                        <div class="info-label">Especie</div>
                        <div class="info-value">${personaje.species}</div>
                    </div>

                    <!-- Fila: Última ubicación -->
                    <div class="info-row">
                        <div class="info-label">Última ubicación</div>
                        <div class="info-value">${personaje.location.name}</div>
                    </div>

                    <!-- Fila: Origen -->
                    <div class="info-row">
                        <div class="info-label">Origen</div>
                        <div class="info-value">${personaje.origin.name}</div>
                    </div>

                </div>
            </div>
        </div>
    `;
    //  INYECTAR EL HTML EN EL DOM
    //
    //  $('#resultado').html(cardHTML)
    //    Selecciona el <div id="resultado"> y reemplaza
    //    todo su contenido con el HTML de la card que armamos.
    //
    //  Esto es lo que se llama "manipulación del DOM":
    //  el DOM (Document Object Model) es la representación en
    //  memoria de todos los elementos HTML de la página.
    //  Cuando usamos .html(), estamos modificando ese árbol
    //  en tiempo real, y el navegador actualiza la vista.
    //
    //  Comparación con JS puro:
    //    JS puro: document.getElementById('resultado').innerHTML = cardHTML;
    //    jQuery:  $('#resultado').html(cardHTML);
    $('#resultado').html(cardHTML);
}
