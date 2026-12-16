/* =========================================================
   DATOS DE LOS JUGADORES
========================================================= */
const jugadores = {
    felipe: {
        nombre: "FELIPE MARTÍNEZ",
        posicion: "COARSE SALT",
        descripcion: "Jugador polivalente, vigente ganador del The Best de TEA United 2026",
        foto: "felipe.jpg",
        instagram: "https://www.instagram.com/p1pe_mvrtinez?knvt=MXM3M2R0dTUxZzJscA==",
        hincha: "COLO-COLO", hinchaSigla: "CC", hinchaEscudo: "colo-colo.png",
        europeo: "BAYERN MÚNICH", europeoSigla: "FCB", europeoEscudo: "bayern.png"
    },
    andres: {
        nombre: "ANDRÉS ROJAS",
        posicion: "CACA'",
        descripcion: "Aporta en labores defensivas, despejes y asistencias para el equipo.",
        foto: "andres.jpg",
        instagram: "https://www.instagram.com/panic.4tt4ck?gwpx=ZWg0eWIxNndmNXMz",
        hincha: "HUACHIPATO", hinchaSigla: "HUA", hinchaEscudo: "huachipato.png",
        europeo: "AC MILAN", europeoSigla: "ACM", europeoEscudo: "ac-milan.png"
    },
    franco: {
        nombre: "FRANCO ARTEAGA",
        posicion: "BROCCOLI",
        descripcion: "Segundo máximo goleador del equipo en el año 2026, con 7 goles.",
        foto: "franco.jpg",
        instagram: "https://www.instagram.com/thornfulwonder?cnvx=MXdlMTZ2ZHBjdGZnYQ==",
        hincha: "COLO-COLO", hinchaSigla: "CC", hinchaEscudo: "colo-colo.png",
        europeo: "REAL MADRID", europeoSigla: "RMA", europeoEscudo: "real-madrid.png"
    },
    miguel: {
        nombre: "MIGUEL ALFARO",
        posicion: "CRISTAL",
        descripcion: "Arquero promesa del equipo.",
        foto: "miguel.jpg",
        instagram: "https://www.instagram.com/malf0ox_35?knvt=bHlwdGM4c3Y4ZzBt",
        hincha: "CURICÓ UNIDO", hinchaSigla: "CU", hinchaEscudo: "curico-unido.png",
        europeo: "FC BARCELONA", europeoSigla: "FCB", europeoEscudo: "barcelona.png"
    },
    juanpablo: {
        nombre: "JUAN PABLO",
        dorsal: "5",
        posicion: "MEDIOCAMPISTA DEFENSIVO",
        descripcion: "Volante de contención de estilo físico, con buen remate de distancia. También puede desempeñarse en defensa y otras posiciones de campo, excepto como portero. Se caracteriza por su entrega y por motivar constantemente a sus compañeros.",
        foto: "juan-pablo.jpg",
        instagram: "",
        hincha: "CURICÓ UNIDO", hinchaSigla: "CU", hinchaEscudo: "curico-unido.png",
        europeo: "LIVERPOOL FC", europeoSigla: "LFC", europeoEscudo: "liverpool.png"
    },
    lukas: {
        nombre: "LUKAS BENÍTEZ",
        posicion: "TV WITHOUT CONTROL",
        descripcion: "Jugador de TEA United.",
        foto: "lukas.jpg",
        instagram: "",
        hincha: "COLO-COLO", hinchaSigla: "CC", hinchaEscudo: "colo-colo.png",
        europeo: "MANCHESTER UNITED", europeoSigla: "MUFC", europeoEscudo: "manchester-united.png"
    }
};

/* =========================================================
   ENTREVISTAS
   Las entrevistas se muestran con las respuestas entregadas por cada jugador.
========================================================= */
const entrevistas = {
    felipe: [
        ["¿Qué se siente ser considerado el mejor jugador de TEA United? (Premio The Best 2026)", "La verdad es increíble, se demostró en cada partido, pero esto es gracias a mis compañeros por intentar demostrar que podemos competir"],
        ["¿Cuál de todos tus goles consideras el más importante?", "En el que remontamos un 3-0, ya que nos dió chance y confianza para jugar y dar el máximo"],
        ["¿Crees que el equipo depende demasiado de tus goles?", "No tanto, la verdad, depende de la confianza que tengamos en cada partido para intentar sacar ventaja"],
        ["¿Qué haces para mantener tu nivel goleador?", "Entreno varias veces a la semana y prácticamente todos los días respiro fútbol, no hay ningún día que no haga algo que tenga que ver con este lindo deporte"],
        ["¿Quién es el compañero que mejor te entiende dentro de la cancha?", "La verdad no hay ninguno en específico, todos somos un equipo, eso nos hace valer dentro de la cancha ya que nos conocemos entre todos"],
        ["¿Te consideras el líder futbolístico del equipo?", "La verdad no siento que haya un lider ya que todos nos entendemos y sabemos lo que tenemos que hacer"],
        ["¿Qué opinas de los delanteros que compiten contigo por un puesto?", "Que son gays (Franco)"],
        ["¿Cuál es tu próximo objetivo personal con TEA United?", "Me gustaría motivar a los chicos a no abandonar el deporte y ayudarlos a ganar en cada partido."],
        ["¿Qué momento vivido con TEA United guardarías como uno de tus mejores recuerdos, independientemente del resultado?", "En el momento en el que jugamos nuestro primer partido, que aun que perdimos, ese fue el inicio de lo que estamos construyendo"],
        ["Si tuvieras que definir a TEA United en una sola frase, ¿cuál sería y por qué?", "Diría DIVERSIÓN ya que la mayoría de los partidos siempre va a haber una vez en la que vamos a reirnos y/o celebrar de forma divertida"]
    ],
    andres: [
        ["¿Cómo describirías tu papel dentro de TEA United?", "No aparezco metiendo goles, pero estoy en los momentos importantes."],
        ["Como jugador defensivo, ¿qué tan importante consideras recuperar y despejar balones?", "Bueno en casos extremos de marcaje, pero malo en situaciones obvias de pase."],
        ["También has aportado varias asistencias. ¿Te gusta participar en el ataque?", "Lo he hecho, pero no es lo mío, ya que soy más de asistir que de meter gol."],
        ["¿Cuál ha sido tu mejor actuación defendiendo la camiseta de TEA United?", "Todos los derbis entre TEA vs. PIE."],
        ["¿Qué haces cuando el equipo está bajo mucha presión del rival?", "Intento quebrar jugadas y veo dónde podría haber un buen pase."],
        ["¿Qué tan importante es la comunicación con tus compañeros durante un partido?", "Baja, ya que casi nunca hablan y nunca me dan pase aunque grite :v"],
        ["¿Qué delantero rival te ha costado más marcar?", "El Gato (Gastón Herrera)."],
        ["¿Qué crees que puedes mejorar como jugador?", "El gol."],
        ["¿Te gustaría asumir más responsabilidades dentro del equipo?", "Si se puede, sí, pero no me preocupa."],
        ["¿Qué esperas conseguir con TEA United en la próxima temporada?", "Ganar el The Best de TEA United, obvio."]
    ],
    franco: [
        ["¿Cómo te has sentido jugando en TEA United desde que comenzó el equipo?", "Desde que empezamos a jugar en el equipo, me he sentido muy bien con mis amigos. Suelo arruinarla en momentos importantes, pero aun así sigo intentando salir adelante y ayudar al equipo durante los partidos."],
        ["¿Qué significa para ti ser uno de los goleadores del equipo?", "Significa ser uno de los pilares del equipo, porque nosotros somos quienes marcamos los goles para ganar los partidos. Pero eso no significa que el resto del equipo no haga nada: todos son jugadores maravillosos, menos el portero (Miguel)."],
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
    juanpablo: [
        ["¿Cómo te sientes al llegar a TEA United y qué te motivó a formar parte del equipo?", "Me siento bastante afortunado, debido a que como futbolista me encanta el fútbol. Muchas gracias por la oportunidad. Me motivaron el compañerismo y el deporte; también vine a buscar oportunidades."],
        ["¿Qué pensaste cuando conociste al equipo y cuáles fueron tus primeras impresiones?", "La verdad, me sentí impresionado porque no pensaba que sería tan ordenado y tan serio. Pensé que sería como cualquier equipo de por ahí. Mi primera impresión fue el compañerismo: mis compañeros nunca dejan de apoyar."],
        ["¿Cómo describirías tu estilo de juego y qué crees que te diferencia de otros jugadores?", "Mi estilo de juego se centra más en el juego brusco o físico y también en el uso de mi tiro de distancia. Diría que me diferencia que, a pesar de ir perdiendo o ganando, jugaré con las mismas ganas y motivaré al equipo como sea."],
        ["¿Cuál es tu regate favorito y qué sientes cuando consigues superar a un rival?", "La verdad, no tengo uno en específico. Trato de utilizar la mayor cantidad de recursos posibles, así que no tengo uno preferido. Al superar a un rival me siento con tanta confianza como si fluyera entre todos."],
        ["¿Cómo te describirías como persona dentro y fuera de la cancha?", "Me describiría como un buen compañero, alguien que nunca dejará de motivarlos ni los dejará nunca de lado, dentro y fuera de la cancha."],
        ["¿Qué compañero de TEA United te ha llamado más la atención y con quién te gustaría formar una gran sociedad?", "Me llamó la atención Miguel Alfaro, debido a que principalmente su fuerte no es el fútbol, pero siempre pone todo de él. Me gustaría fortalecer el vínculo con todos para poder complementarnos y jugar bien con todos."],
        ["¿Qué esperas aportar al equipo y qué te gustaría conseguir durante tu etapa en TEA United?", "Me gustaría aportar goles y asistencias, también poder ayudar a mejorar a mis compañeros y ojalá ganar todos los partidos durante mi etapa en el club."],
        ["¿Tienes algún objetivo personal que te gustaría alcanzar con la camiseta de TEA United?", "Me gustaría tener una racha de partidos ganados y lograr ser el máximo asistidor o el máximo goleador. Me comprometería a dar todo de mí y nunca rendirme."],
        ["¿Qué mensaje les dejarías a los hinchas de TEA United antes de tu debut?", "Les diría a los hinchas que gracias por confiar en mí, sobre todo en el club, y que no los decepcionaré nunca. Mientras el 5 esté en mi espalda, nunca dejaré de rendirme y daré todo de mí para que el equipo triunfe cada día, avancemos y ganemos como club."]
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
    const clubes = document.querySelector(".clubes-jugador");
    const tieneClubes = Boolean(jugador.hincha && jugador.europeo);
    clubes.style.display = tieneClubes ? "grid" : "none";
    if (tieneClubes) {
        document.getElementById("jugadorHincha").textContent = jugador.hincha;
        document.getElementById("jugadorHinchaEscudo").src = jugador.hinchaEscudo;
        document.getElementById("jugadorHinchaEscudo").alt = "Escudo de " + jugador.hincha;
        document.getElementById("jugadorEuropeo").textContent = jugador.europeo;
        document.getElementById("jugadorEuropeoEscudo").src = jugador.europeoEscudo;
        document.getElementById("jugadorEuropeoEscudo").alt = "Escudo de " + jugador.europeo;
    }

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
   NOTICIAS DINÁMICAS DEL CLUB
   Los textos corresponden a las noticias ya publicadas en la web.
========================================================= */
const noticiasClub = [
    { categoria:"INSTITUCIONAL", titulo:"JUANJO ASUME LA PRESIDENCIA DE TEA UNITED", resumen:"Juan José (Juanjo) asume oficialmente la presidencia de TEA United. Comienza una nueva etapa de trabajo y compromiso con el club.", fecha:"TEMPORADA 2026" },
    { categoria:"DISCIPLINA", titulo:"VARIAS PELEAS EN LOS VESTUARIOS SACUDEN AL CLUB", resumen:"Se registraron varios enfrentamientos en los vestuarios de TEA United. Una situación que genera preocupación y deja al grupo con el desafío de recuperar la convivencia.", fecha:"TEMPORADA 2026" },
    { categoria:"PREMIOS · THE BEST", titulo:"FELIPE SE QUEDA CON EL THE BEST DE TEA UNITED", resumen:"Felipe fue elegido como el mejor jugador del equipo durante el año y se llevó el premio The Best de TEA United.", fecha:"TEMPORADA 2026" },
    { categoria:"PREMIOS · PREMIO FRANCO", titulo:"FELIPE GANA EL PREMIO FRANCO AL MEJOR GOL DEL AÑO", resumen:"El gol de Felipe fue elegido como el mejor de la temporada y recibió el Premio Franco, reconocimiento equivalente al Puskás.", fecha:"TEMPORADA 2026" },
    { categoria:"INSÓLITO", titulo:"¡ARTEAGA SE QUEDA A MILÍMETROS DE LA GLORIA!", resumen:"Franco Arteaga estuvo cerca de marcar un gol decisivo, pero el balón terminó impactando en el poste.", fecha:"TEMPORADA 2026" },
    { categoria:"POLÉMICA", titulo:"¡FELIPE MARTÍNEZ CONFIESA UNA INSÓLITA CONFUSIÓN: «NO SABÍA QUE ERAN TRAVESTIS»", resumen:"El delantero de TEA United sorprendió con una inesperada declaración al recordar un episodio de su vida personal. Según sus propias palabras, no se habría dado cuenta de la situación hasta después,", fecha:"TEMPORADA 2026" },
    { categoria:"DEUDAS", titulo:"¡JUANJO PASA LA CUENTA! MIGUEL DEBERÁ PAGAR 25.000 CLP", resumen:"El presidente Juan José (Juanjo) habría exigido al portero Miguel Alfaro saldar una deuda pendiente.", fecha:"TEMPORADA 2026" }
];
let noticiaActual = 0;
function renderNoticias() {
    const destacada = document.getElementById("noticiaDestacada");
    const secundarias = document.getElementById("noticiasSecundarias");
    if (!destacada || !secundarias) return;
    const n = noticiasClub[noticiaActual];
    destacada.innerHTML = `<span class="noticia-destacada-tipo">${n.categoria} · ${n.fecha}</span><h3>${n.titulo}</h3><p>${n.resumen}</p><span class="noticia-leer">LEER NOTICIA COMPLETA ↗</span>`;
    destacada.onclick = () => abrirNoticia(noticiaActual);
    destacada.setAttribute("role", "button"); destacada.setAttribute("tabindex", "0");
    destacada.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirNoticia(noticiaActual); } };
    document.getElementById("noticiaContador").textContent = `${String(noticiaActual+1).padStart(2,"0")} / ${String(noticiasClub.length).padStart(2,"0")}`;
    secundarias.replaceChildren();
    noticiasClub.forEach((item, index) => {
        if (index === noticiaActual) return;
        const button = document.createElement("button"); button.type="button"; button.className="noticia-mini";
        button.innerHTML = `<small>${item.categoria}</small><strong>${item.titulo}</strong><small>${item.fecha} · VER NOTICIA ↗</small>`;
        button.addEventListener("click", () => { noticiaActual=index; renderNoticias(); });
        secundarias.appendChild(button);
    });
}
function abrirNoticia(index) {
    const n=noticiasClub[index]; if(!n) return;
    document.getElementById("noticiaModalCategoria").textContent=n.categoria;
    document.getElementById("noticiaModalFecha").textContent=n.fecha;
    document.getElementById("noticiaModalTitulo").textContent=n.titulo;
    document.getElementById("noticiaModalTexto").textContent=n.resumen;
    document.getElementById("noticiaModal").classList.add("activo"); document.body.style.overflow="hidden";
}
function cerrarNoticia(){ document.getElementById("noticiaModal").classList.remove("activo"); document.body.style.overflow=""; }
document.getElementById("noticiaAnterior")?.addEventListener("click",()=>{noticiaActual=(noticiaActual-1+noticiasClub.length)%noticiasClub.length;renderNoticias();});
document.getElementById("noticiaSiguiente")?.addEventListener("click",()=>{noticiaActual=(noticiaActual+1)%noticiasClub.length;renderNoticias();});
renderNoticias();

/* =========================================================
   DETALLE DE RECONOCIMIENTOS DE LA VITRINA
========================================================= */
const reconocimientos = {
    thebest:{titulo:"THE BEST 2026",ganador:"Felipe Martínez · Mejor jugador de TEA United",detalle:"Distinción al mejor jugador del club durante la temporada 2026.",segundo:"Segundo lugar: Lukas Benítez."},
    bota:{titulo:"BOTA DE ORO 2026",ganador:"Felipe Martínez · 14 goles",detalle:"Máximo goleador de la temporada 2026 de TEA United.",segundo:"Segundo lugar: Franco Arteaga · 7 goles."},
    franco:{titulo:"PREMIO FRANCO 2026",ganador:"Felipe Martínez",detalle:"Reconocimiento al mejor gol de la temporada 2026, el premio equivalente al Puskás de TEA United.",segundo:""},
    asistidor:{titulo:"MAYOR ASISTIDOR 2026",ganador:"Andrés Rojas · 11 asistencias",detalle:"Jugador con más asistencias durante la temporada 2026.",segundo:"Segundo lugar: Felipe Martínez · 3 asistencias."}
};
function abrirPremio(id){
    const p=reconocimientos[id]; if(!p)return;
    document.getElementById("premioModalTitulo").textContent=p.titulo;
    document.getElementById("premioModalGanador").textContent=p.ganador;
    document.getElementById("premioModalDetalle").textContent=p.detalle;
    document.getElementById("premioModalSegundo").textContent=p.segundo;
    document.getElementById("premioModal").classList.add("activo"); document.body.style.overflow="hidden";
}
function cerrarPremio(){document.getElementById("premioModal").classList.remove("activo");document.body.style.overflow="";}
document.querySelectorAll("[data-premio]").forEach(b=>b.addEventListener("click",()=>abrirPremio(b.dataset.premio)));

/* =========================================================
   CIERRE DE MODALES
========================================================= */
document.addEventListener("click", function(event) {
    if (event.target.id === "jugadorModal") cerrarJugador();
    if (event.target.id === "entrevistaModal") cerrarEntrevista();
    if (event.target.id === "noticiaModal") cerrarNoticia();
    if (event.target.id === "premioModal") cerrarPremio();
});
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        cerrarJugador();
        cerrarEntrevista();
        cerrarNoticia();
        cerrarPremio();
    }
});


/* =========================================================
   NAVEGACIÓN SUPERIOR
   Todas las secciones permanecen visibles; cada opción desplaza
   suavemente hasta su apartado correspondiente.
========================================================= */
(function iniciarNavegacion() {
    const enlaces = [...document.querySelectorAll("header nav a[href^='#']")];
    const secciones = enlaces
        .map(enlace => document.querySelector(enlace.getAttribute("href")))
        .filter(Boolean);

    if (!enlaces.length || !secciones.length) return;

    enlaces.forEach(enlace => {
        enlace.addEventListener("click", evento => {
            const destino = document.querySelector(enlace.getAttribute("href"));
            if (!destino) return;
            evento.preventDefault();
            destino.scrollIntoView({ behavior: "smooth", block: "start" });
            history.replaceState(null, "", enlace.getAttribute("href"));
        });
    });

    const activar = id => {
        enlaces.forEach(enlace => {
            const activo = enlace.getAttribute("href") === "#" + id;
            enlace.classList.toggle("active", activo);
            if (activo) enlace.setAttribute("aria-current", "location");
            else enlace.removeAttribute("aria-current");
        });
    };

    if ("IntersectionObserver" in window) {
        const observador = new IntersectionObserver(entradas => {
            const visibles = entradas
                .filter(entrada => entrada.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
            if (visibles[0]) activar(visibles[0].target.id);
        }, {
            rootMargin: "-24% 0px -58% 0px",
            threshold: [0, .15, .35, .6]
        });
        secciones.forEach(seccion => observador.observe(seccion));
    }

    const inicial = location.hash && document.querySelector(location.hash);
    if (inicial) {
        setTimeout(() => inicial.scrollIntoView({ behavior: "auto", block: "start" }), 80);
        activar(inicial.id);
    } else {
        activar("inicio");
    }
})();
