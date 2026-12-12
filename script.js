/* =========================================================
   DATOS DE LOS JUGADORES
========================================================= */
const jugadores = {
    felipe: {
        nombre: "FELIPE MARTÍNEZ",
        posicion: "JUGADOR",
        descripcion: "Ganador del The Best de TEA United, máximo goleador del año con 14 tantos y ganador del Premio Franco al mejor gol de la temporada.",
        foto: "felipe.jpg",
        instagram: "https://www.instagram.com/p1pe_mvrtinez?knvt=MXM3M2R0dTUxZzJscA=="
    },
    andres: {
        nombre: "ANDRÉS ROJAS",
        posicion: "JUGADOR",
        descripcion: "Aporta en labores defensivas, despejes y asistencias para el equipo.",
        foto: "andres.jpg",
        instagram: "https://www.instagram.com/panic.4tt4ck?gwpx=ZWg0eWIxNndmNXMz"
    },
    franco: {
        nombre: "FRANCO ARTEAGA",
        posicion: "JUGADOR",
        descripcion: "Segundo máximo goleador del equipo en el año, con 7 goles.",
        foto: "franco.jpg",
        instagram: "https://www.instagram.com/thornfulwonder?cnvx=MXdlMTZ2ZHBjdGZnYQ=="
    },
    miguel: {
        nombre: "MIGUEL ALFARO",
        posicion: "PORTERO",
        descripcion: "Guardameta de TEA United.",
        foto: "miguel.jpg",
        instagram: "https://www.instagram.com/malf0ox_35?knvt=bHlwdGM4c3Y4ZzBt"
    },
    lukas: {
        nombre: "LUKAS BENÍTEZ",
        posicion: "JUGADOR",
        descripcion: "Jugador de TEA United.",
        foto: "lukas.jpg",
        instagram: ""
    }
};

/* =========================================================
   ENTREVISTAS
   Las entrevistas se muestran con las respuestas entregadas por cada jugador.
========================================================= */
const entrevistas = {
    felipe: [
        ["¿Qué se siente ser considerado el mejor jugador de TEA United? (Premio The Best 2026)", "La verdad es increíble, se demostró en cada partido, pero esto es gracias a mis compañeros por intentar demostrar que podemos competir"],
        ["¿Cuál de todos tus goles consideras el más importante?", "En el que probé tirar desde lejos y rozó el poste, ya que nos dió chance y confianza para jugar y dar el máximo"],
        ["¿Crees que el equipo depende demasiado de tus goles?", "No tanto, la verdad, depende de la confianza que tengamos en cada partido para intentar sacar ventaja"],
        ["¿Qué haces para mantener tu nivel goleador?", "Entreno varias veces a la semana y prácticamente todos los días respiro fútbol, no hay ningún día que no haga algo que tenga que ver con este lindo deporte"],
        ["¿Quién es el compañero que mejor te entiende dentro de la cancha?", "La verdad no hay ninguno en específico, todos somos un equipo, eso nos hace valer dentro de la cancha ya que nos conocemos entre todos"],
        ["¿Te consideras el líder futbolístico del equipo?", "La verdad puede que hayan momentos en los que motive y intente buscar más jugadas a gol pero eso no me da el brazalete"],
        ["¿Qué opinas de los delanteros que compiten contigo por un puesto?", "Que son gays (Franco)"],
        ["¿Cuál es tu próximo objetivo personal con TEA United?", "Me gustaría motivar a los chicos a abandonar el deporte y ayudarlos a ganar en cada partido."],
        ["¿Qué momento vivido con TEA United guardarías como uno de tus mejores recuerdos, independientemente del resultado?", "En el momento en el que jugamos nuestro primer partido, que aun que perdimos, ese fue el inicio de algo muy lindo"],
        ["Si tuvieras que definir a TEA United en una sola frase, ¿cuál sería y por qué?", "Diría DIVERSIÓN ya que la mayoría de los partidos siempre va a haber una vez en la que vamos a reirnos y/o celebrar de forma divertida"]
    ],
    andres: [
        ["¿Qué es lo que más aportas al equipo?", "Intento aportar compromiso, esfuerzo y ayudar al equipo tanto en defensa como en ataque."],
        ["¿Cuál ha sido tu mejor recuerdo en TEA United?", "Uno de mis mejores recuerdos es compartir los partidos y momentos importantes con el equipo."],
        ["¿Qué te gustaría conseguir con el club?", "Me gustaría que sigamos creciendo y consiguiendo buenos resultados."]
    ],
    franco: [
        ["¿Cómo te has sentido jugando en TEA United desde que comenzó el equipo?", "Desde que empezamos a jugar en el equipo, me he sentido muy bien con mis amigos. Suelo arruinarla en momentos importantes, pero aun así sigo intentando salir adelante y ayudar al equipo durante los partidos."],
        ["¿Qué significa para ti ser uno de los goleadores del equipo?", "Significa ser uno de los pilares del equipo, porque nosotros somos quienes marcamos los goles para ganar los partidos. Pero eso no significa que el resto del equipo no haga nada: todos son jugadores maravillosos, menos el portero."],
        ["Ganaste la Bota de Oro con 7 goles como segundo máximo goleador. ¿Qué opinas de ese logro?", "Es un logro increíble que conseguí gracias a mi esfuerzo, a pesar de tener una pésima puntería. Aunque ese logro no se compara con lo que estamos creando aquí."],
        ["¿Cuál ha sido el gol más especial que has marcado con TEA United?", "El gol más increíble que he marcado fue uno que llegó gracias a un pase de mi compañero Andrés Rojas. A pesar de tener varios jugadores defendiendo, el balón terminó entrando al arco y marqué un punto."],
        ["¿Qué crees que te diferencia de los otros delanteros del equipo?", "Que no importa dónde esté la pelota, voy a intentar conseguirla para marcar un gol, incluso si está a tres metros del suelo. Pero aun así, suelo fallar bastante."],
        ["¿Qué es lo que más te cuesta cuando juegas contra una defensa complicada?", "Concentrarme en marcar. Cuando me encuentro con una defensa complicada, suelo ponerme muy nervioso y termino fallando o perdiendo la posesión del balón."],
        ["¿Cómo es tu relación futbolística con Felipe Martínez?", "Considero a Felipe Martínez un amigo muy cercano. Aunque a veces nuestra comunicación no es mucha, es un buen delantero y hace buenas jugadas."],
        ["¿Qué aspecto de tu juego te gustaría mejorar?", "Me gustaría mejorar mi puntería porque, como mencioné anteriormente, suelo fallar bastante."],
        ["¿Qué objetivo personal tienes para la próxima temporada?", "Ganar el Premio Franco a cualquier coste, a menos que eso implique quitarle el balón o las oportunidades de gol a mis compañeros."],
        ["¿Qué mensaje le dejarías a los hinchas de TEA United?", "Sigan luchando por lo que quieren. Aquellos que se rinden son quienes no perseveraron ante las dificultades. Los únicos que les ponen límites son ustedes mismos. ¡Vayan más allá!"]
    ],
    miguel: [
        ["¿Cómo ha sido tu experiencia defendiendo el arco de TEA United?", "Bastante positiva. Este equipo es la principal razón por la que quise practicar este deporte."],
        ["Has tenido partidos con grandes atajadas. ¿Cuál recuerdas especialmente?", "Una vez tiraron desde como la mitad de la cancha y me llegó justo a mis manos, y la pude atajar."],
        ["¿Qué tan difícil es mantener la concentración durante todo el partido?", "Más o menos difícil, en especial porque hay veces que el rival no llega al arco en mucho tiempo y termino disociándome."],
        ["¿Sientes que tu posicionamiento en el centro del arco es una de tus mayores fortalezas?", "La verdad diría que sí, pero es porque no tengo muchas fortalezas."],
        ["También has recibido algunos goles que quizás podrías haber evitado. ¿Cómo trabajas para corregir esos errores?", "Pienso en qué fue lo que me equivoqué y en cómo corregirlo. Además, todo el tiempo pienso en mis errores."],
        ["¿Cuál consideras que ha sido tu mayor aprendizaje desde que comenzaste?", "Que hay cosas en las que puedo ser bueno."],
        ["¿Qué haces cuando cometes un error que termina en gol?", "Primero me frustro y pido disculpas a todo el equipo, y después sigo normalmente con el partido."],
        ["¿Qué le prometes a la afición de TEA United para los próximos partidos?", "Mejorar y tener al menos un partido sin recibir goles."],
        ["¿Qué crees que necesita TEA United para convertirse en un equipo más competitivo?", "Tener mas disciplina y tomarse mas enserio los partidos ademas de estar todo el partido enfocados en ganar"],
        ["Si pudieras cambiar algo de tu rendimiento en los partidos anteriores, ¿qué cambiarías?", "Recibir menos goles"]
    ],
    lukas: [
        ["¿Cómo describirías tu forma de jugar?", "Intento adaptarme a lo que necesita el equipo y dar lo mejor de mí en cada partido."],
        ["¿Qué es lo que más te gusta del equipo?", "Compartir con mis compañeros y ser parte de TEA United."],
        ["¿Qué esperas lograr con TEA United?", "Seguir creciendo como jugador y ayudar al club a conseguir sus objetivos."]
    ]
};

/* =========================================================
   MODAL DE JUGADORES
========================================================= */
function abrirJugador(id) {
    const jugador = jugadores[id];
    if (!jugador) return;

    document.getElementById("jugadorImagen").src = jugador.foto;
    document.getElementById("jugadorImagen").alt = jugador.nombre;
    document.getElementById("jugadorPosicion").textContent = jugador.posicion;
    document.getElementById("jugadorNombre").textContent = jugador.nombre;
    document.getElementById("jugadorDescripcion").textContent = jugador.descripcion;

    const instagram = document.getElementById("jugadorInstagram");
    if (jugador.instagram) {
        instagram.href = jugador.instagram;
        instagram.style.display = "inline-block";
    } else {
        instagram.removeAttribute("href");
        instagram.style.display = "none";
    }

    document.getElementById("jugadorModal").classList.add("activo");
    document.body.style.overflow = "hidden";
}
function cerrarJugador() {
    document.getElementById("jugadorModal").classList.remove("activo");
    document.body.style.overflow = "";
}

/* =========================================================
   MODAL DE ENTREVISTAS
========================================================= */
function abrirEntrevista(id) {
    const jugador = jugadores[id];
    const preguntas = entrevistas[id];
    if (!jugador || !preguntas) return;

    document.getElementById("entrevistaNombre").textContent = jugador.nombre;

    const contenedor = document.getElementById("entrevistaPreguntas");
    contenedor.replaceChildren();

    preguntas.forEach(([pregunta, respuesta]) => {
        const bloque = document.createElement("div");
        bloque.className = "entrevista-pregunta";

        const titulo = document.createElement("h3");
        titulo.textContent = pregunta;

        const texto = document.createElement("p");
        texto.textContent = respuesta;

        bloque.append(titulo, texto);
        contenedor.appendChild(bloque);
    });

    document.getElementById("entrevistaModal").classList.add("activo");
    document.body.style.overflow = "hidden";
}
function cerrarEntrevista() {
    document.getElementById("entrevistaModal").classList.remove("activo");
    document.body.style.overflow = "";
}

/* =========================================================
   CIERRE DE MODALES
========================================================= */
document.addEventListener("click", function(event) {
    if (event.target.id === "jugadorModal") cerrarJugador();
    if (event.target.id === "entrevistaModal") cerrarEntrevista();
});
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        cerrarJugador();
        cerrarEntrevista();
    }
});


/* =========================================================
   NAVEGACIÓN POR RUEDA · UNA SECCIÓN VISIBLE A LA VEZ
========================================================= */
(function iniciarNavegacionRueda() {
    const secciones = [
        { id: "inicio", nombre: "INICIO" },
        { id: "historia", nombre: "HISTORIA" },
        { id: "jugadores", nombre: "PLANTEL" },
        { id: "usuarios-destacados", nombre: "DESTACADOS" },
        { id: "partidos", nombre: "PARTIDOS" },
        { id: "noticias", nombre: "NOTICIAS" },
        { id: "vitrina", nombre: "VITRINA" },
        { id: "entrevistas", nombre: "ENTREVISTAS" },
        { id: "colaboradores", nombre: "COLABORADORES" },
        { id: "tienda", nombre: "TIENDA" }
    ];
    const paneles = secciones.map(item => document.getElementById(item.id));
    if (paneles.some(panel => !panel)) return;

    let actual = 0;
    const opciones = document.querySelectorAll(".wheel-option");
    const contador = document.getElementById("wheelCounter");
    const progreso = document.getElementById("wheelProgress");

    paneles.forEach(panel => panel.classList.add("app-panel"));

    function mostrar(indice) {
        actual = (indice + secciones.length) % secciones.length;
        paneles.forEach((panel, i) => {
            panel.hidden = i !== actual;
            panel.setAttribute("aria-hidden", i !== actual ? "true" : "false");
        });
        opciones.forEach(boton => {
            const offset = Number(boton.dataset.offset);
            const item = secciones[(actual + offset + secciones.length) % secciones.length];
            boton.textContent = item.nombre;
            boton.setAttribute("aria-label", "Ir a " + item.nombre.toLowerCase());
            boton.classList.toggle("active-option", offset === 0);
            boton.classList.toggle("side-option", offset !== 0);
            boton.onclick = () => mostrar(actual + offset);
        });
        contador.textContent = String(actual + 1).padStart(2, "0") + " / " + String(secciones.length).padStart(2, "0");
        progreso.style.width = ((actual + 1) / secciones.length * 100) + "%";
        history.replaceState(null, "", "#" + secciones[actual].id);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.getElementById("wheelPrev").addEventListener("click", () => mostrar(actual - 1));
    document.getElementById("wheelNext").addEventListener("click", () => mostrar(actual + 1));
    document.querySelectorAll("[data-go]").forEach(boton => {
        boton.addEventListener("click", () => mostrar(secciones.findIndex(item => item.id === boton.dataset.go)));
    });
    document.querySelectorAll('a[href^="#"]').forEach(enlace => {
        enlace.addEventListener("click", evento => {
            const destino = enlace.getAttribute("href").slice(1);
            const indice = secciones.findIndex(item => item.id === destino);
            if (indice >= 0) {
                evento.preventDefault();
                mostrar(indice);
            }
        });
    });
    document.addEventListener("keydown", evento => {
        if (document.querySelector(".jugador-modal.activo")) return;
        if (evento.key === "ArrowRight") mostrar(actual + 1);
        if (evento.key === "ArrowLeft") mostrar(actual - 1);
    });
    const inicial = secciones.findIndex(item => item.id === location.hash.slice(1));
    mostrar(inicial >= 0 ? inicial : 0);
})();
