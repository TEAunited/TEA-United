/* =========================================================
   DATOS DE LOS JUGADORES
========================================================= */

const jugadores = {
    felipe: {
        nombre: "FELIPE MARTÍNEZ",
        posicion: "DELANTERO · THE BEST · BOTA DE ORO",
        descripcion: "Jugador polivalente y reciente ganador del The Best de TEA United 2026.",
        foto: "fotos/felipe.jpg",
        instagram: "https://www.instagram.com/p1pe_mvrtinez?knvt=MXM3M2R0dTUxZzJscA=="
    },
    andres: {
        nombre: "ANDRÉS ROJAS",
        posicion: "JUGADOR",
        descripcion: "Aporta en labores defensivas, despejes y asistencias para el equipo.",
        foto: "fotos/andres.jpg",
        instagram: "https://www.instagram.com/panic.4tt4ck?gwpx=ZWg0eWIxNndmNXMz"
    },
    franco: {
        nombre: "FRANCO ARTEAGA",
        posicion: "DELANTERO",
        descripcion: "Delantero Centro con hambre de gol.",
        foto: "fotos/franco.jpg",
        instagram: "https://www.instagram.com/thornfulwonder?cnvx=MXdlMTZ2ZHBjdGZnYQ=="
    },
    miguel: {
        nombre: "MIGUEL ALFARO",
        posicion: "PORTERO",
        descripcion: "Guardameta de TEA United.",
        foto: "fotos/miguel.jpg",
        instagram: "https://www.instagram.com/malf0ox_35?knvt=bHlwdGM4c3Y4ZzBt"
    },
    lukas: {
        nombre: "LUKAS BENÍTEZ",
        posicion: "JUGADOR",
        descripcion: "Mediocampista que aporta con jugadas a gol y presión al rival.",
        foto: "fotos/lukas.jpg",
        instagram: ""
    }
};


/* =========================================================
   MODAL DE JUGADORES
========================================================= */

function abrirJugador(id) {

    const jugador = jugadores[id];

    if (!jugador) {
        return;
    }

    const modal = document.getElementById("jugadorModal");

    const imagen = document.getElementById("jugadorImagen");
    const posicion = document.getElementById("jugadorPosicion");
    const nombre = document.getElementById("jugadorNombre");
    const descripcion = document.getElementById("jugadorDescripcion");
    const instagram = document.getElementById("jugadorInstagram");

    imagen.src = jugador.foto;
    imagen.alt = jugador.nombre;

    posicion.textContent = jugador.posicion;
    nombre.textContent = jugador.nombre;
    descripcion.textContent = jugador.descripcion;

    if (jugador.instagram) {

        instagram.href = jugador.instagram;
        instagram.style.display = "inline-block";

    } else {

        instagram.removeAttribute("href");
        instagram.style.display = "none";

    }

    modal.classList.add("activo");

    document.body.style.overflow = "hidden";
}


/* =========================================================
   CERRAR MODAL
========================================================= */

function cerrarJugador() {

    const modal = document.getElementById("jugadorModal");

    modal.classList.remove("activo");

    document.body.style.overflow = "";

}


/* =========================================================
   CERRAR MODAL HACIENDO CLICK FUERA
========================================================= */

document.addEventListener("click", function(event) {

    const modal = document.getElementById("jugadorModal");

    if (event.target === modal) {
        cerrarJugador();
    }

});


/* =========================================================
   CERRAR MODAL CON ESC
========================================================= */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        cerrarJugador();
    }

});


/* =========================================================
   FOTOS DE LAS TARJETAS
========================================================= */

document.addEventListener("DOMContentLoaded", function() {

    const tarjetas = document.querySelectorAll(".player-card");

    tarjetas.forEach(function(tarjeta) {

        const id = tarjeta.dataset.player;

        const jugador = jugadores[id];

        if (!jugador) {
            return;
        }

        const foto = tarjeta.querySelector(".player-photo");

        if (foto) {

            foto.src = jugador.foto;
            foto.alt = jugador.nombre;

        }

    });

});


/* =========================================================
   PRESIDENTE
========================================================= */

const usuariosDestacados = {
    teaunited: { nombre: "TEA UNITED", instagram: "https://www.instagram.com/teaunited?knvt=Znpvd2ExN3h5cW9s" },
    juanjo: { nombre: "JUANJO", instagram: "https://www.instagram.com/agusv.ibes?avpt=MWVmdG9lNThmYmE4eg==" },
    felipe: { nombre: "FELIPE MARTÍNEZ", instagram: "https://www.instagram.com/p1pe_mvrtinez?knvt=MXM3M2R0dTUxZzJscA==" },
    andres: { nombre: "ANDRÉS ROJAS", instagram: "https://www.instagram.com/panic.4tt4ck?gwpx=ZWg0eWIxNndmNXMz" },
    franco: { nombre: "FRANCO ARTEAGA", instagram: "https://www.instagram.com/thornfulwonder?cnvx=MXdlMTZ2ZHBjdGZnYQ==" },
    miguel: { nombre: "MIGUEL ALFARO", instagram: "https://www.instagram.com/malf0ox_35?knvt=bHlwdGM4c3Y4ZzBt" }
};


function abrirUsuarioDestacado(id) {

    const usuario = usuariosDestacados[id];

    if (!usuario) {
        return;
    }

    window.open(
        usuario.instagram,
        "_blank",
        "noopener,noreferrer"
    );

}