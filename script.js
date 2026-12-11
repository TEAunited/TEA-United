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
   Las preguntas y respuestas son espacios iniciales editables.
========================================================= */
const entrevistas = {
    felipe: [
        ["¿Cómo te describirías como jugador?", "Soy un jugador que intenta aportar en distintas zonas de la cancha y ayudar al equipo en lo que necesite."],
        ["¿Qué es lo que más disfrutas de jugar en TEA United?", "Disfruto compartir con mis compañeros, competir y representar al club."],
        ["¿Qué objetivo tienes para la próxima temporada?", "Seguir mejorando y ayudar a TEA United a conseguir nuevos logros."]
    ],
    andres: [
        ["¿Qué es lo que más aportas al equipo?", "Intento aportar compromiso, esfuerzo y ayudar al equipo tanto en defensa como en ataque."],
        ["¿Cuál ha sido tu mejor recuerdo en TEA United?", "Uno de mis mejores recuerdos es compartir los partidos y momentos importantes con el equipo."],
        ["¿Qué te gustaría conseguir con el club?", "Me gustaría que sigamos creciendo y consiguiendo buenos resultados."]
    ],
    franco: [
        ["¿Cómo definirías tu estilo de juego?", "Me gusta participar en ataque, buscar espacios y aprovechar las oportunidades para marcar."],
        ["¿Qué significa para ti marcar goles con TEA United?", "Es una alegría poder ayudar al equipo y aportar al resultado."],
        ["¿Cuál es tu meta personal para la próxima temporada?", "Seguir mejorando mi rendimiento y marcar más goles."]
    ],
    miguel: [
        ["¿Cómo ha sido tu experiencia defendiendo el arco de TEA United?", "Bastante positiva. Este equipo es la principal razón por la que quise practicar este deporte."],
        ["Has tenido partidos con grandes atajadas. ¿Cuál recuerdas especialmente?", "Una vez tiraron desde como la mitad de la cancha y me llegó justo a mis manos, y la pude atajar."],
        ["¿Qué tan difícil es mantener la concentración durante todo el partido?", "Más o menos difícil, en especial porque hay veces que el rival no llega al arco en mucho tiempo y termino disociándome."],
        ["¿Sientes que tu posicionamiento en el centro del arco es una de tus mayores fortalezas?", "La verdad diría que sí, pero es porque no tengo muchas fortalezas."],
        ["También has recibido algunos goles que quizás podrías haber evitado. ¿Cómo trabajas para corregir esos errores?", "Pienso en qué fue lo que me equivoqué y en cómo corregirlo. Además, todo el tiempo pienso en mis errores."],
        ["¿Cuál consideras que ha sido tu mayor aprendizaje desde que comenzaste?", "Que hay cosas en las que puedo ser bueno."],
        ["¿Qué haces cuando cometes un error que termina en gol?", "Primero me frustro y pido disculpas a todo el equipo, y después sigo normalmente con el partido."],
        ["¿Qué le prometes a la afición de TEA United para los próximos partidos?", "Mejorar y tener al menos un partido sin recibir goles."]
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
