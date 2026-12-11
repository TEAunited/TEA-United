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
        ["¿Cómo te describirías como jugador?", "Respuesta pendiente de completar."],
        ["¿Qué es lo que más disfrutas de jugar en TEA United?", "Respuesta pendiente de completar."],
        ["¿Qué objetivo tienes para la próxima temporada?", "Respuesta pendiente de completar."]
    ],
    andres: [
        ["¿Qué es lo que más aportas al equipo?", "Respuesta pendiente de completar."],
        ["¿Cuál ha sido tu mejor recuerdo en TEA United?", "Respuesta pendiente de completar."],
        ["¿Qué te gustaría conseguir con el club?", "Respuesta pendiente de completar."]
    ],
    franco: [
        ["¿Cómo definirías tu estilo de juego?", "Respuesta pendiente de completar."],
        ["¿Qué significa para ti marcar goles con TEA United?", "Respuesta pendiente de completar."],
        ["¿Cuál es tu meta personal para la próxima temporada?", "Respuesta pendiente de completar."]
    ],
    miguel: [
        ["¿Qué es lo más importante para un buen portero?", "Respuesta pendiente de completar."],
        ["¿Cómo te preparas antes de un partido?", "Respuesta pendiente de completar."],
        ["¿Qué objetivo tienes con TEA United?", "Respuesta pendiente de completar."]
    ],
    lukas: [
        ["¿Cómo describirías tu forma de jugar?", "Respuesta pendiente de completar."],
        ["¿Qué es lo que más te gusta del equipo?", "Respuesta pendiente de completar."],
        ["¿Qué esperas lograr con TEA United?", "Respuesta pendiente de completar."]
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

    document.getElementById("entrevistaImagen").src = jugador.foto;
    document.getElementById("entrevistaImagen").alt = jugador.nombre;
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
