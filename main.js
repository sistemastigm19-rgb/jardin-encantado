/* =========================
   RECUERDOS
========================= */

const recuerdos = {

    1: {
        icono: "🌹",
        titulo: "Nuestro comienzo",

        mensaje: `
        Mi amor...

        A veces pienso en cómo empezó
        nuestra historia.

        Nunca imaginé que conocería
        a alguien que se volvería
        tan importante para mí.

        Y si pudiera regresar el tiempo,
        volvería a elegir conocerte.

        Una y mil veces. ❤️
        `
    },

    2: {
        icono: "🌷",
        titulo: "Lo que amo de ti",

        mensaje: `
        ¿Sabes qué es lo que más amo de ti?

        Amo tu sonrisa.

        Amo compartir mis días contigo.

        Amo esos pequeños momentos
        que quizá parecen normales,
        pero que para mí son especiales.

        Y sobre todo...

        Amo que seas tú. 💕
        `
    },

    3: {
        icono: "🌻",
        titulo: "Nuestro recuerdo favorito",

        mensaje: `
        Hay momentos que quisiera
        guardar para siempre.

        Esos días en los que estamos juntos
        y el tiempo parece pasar
        demasiado rápido.

        No necesito grandes aventuras.

        Porque incluso los momentos
        más sencillos se vuelven
        especiales cuando estoy contigo.

        Gracias por tantos recuerdos bonitos. ❤️
        `
    },

    4: {
        icono: "🌸",
        titulo: "Gracias por existir",

        mensaje: `
        Gracias, mi amor.

        Gracias por cada sonrisa.

        Por cada conversación.

        Por cada momento que compartimos.

        Por estar presente en mi vida.

        No sé qué sorpresas nos tenga
        preparado el futuro...

        Pero me encanta saber
        que nuestra historia continúa. 💗
        `
    },

    5: {
        icono: "🪻",
        titulo: "Nuestros sueños",

        mensaje: `
        Hay tantas cosas que quisiera
        vivir contigo...

        Conocer lugares nuevos.

        Ver atardeceres.

        Reírnos de cosas tontas.

        Tomarnos miles de fotografías.

        Crear recuerdos que algún día
        podamos contar con una sonrisa.

        Y seguir construyendo
        esta bonita historia juntos. ✨
        `
    },

    6: {
        icono: "🌼",
        titulo: "Mi promesa",

        mensaje: `
        No puedo prometerte
        que todos los días serán perfectos.

        Pero sí puedo prometerte
        que quiero seguir esforzándome
        por cuidar lo que tenemos.

        Escucharte.

        Respetarte.

        Celebrar tus logros.

        Y acompañarte mientras
        seguimos creciendo.

        Te quiero muchísimo, mi princesa. ❤️
        `
    }

};


/* =========================
   ELEMENTOS HTML
========================= */

const bienvenida = document.getElementById("bienvenida");

const jardin = document.getElementById("jardin");

const btnEntrar = document.getElementById("btnEntrar");

const flores = document.querySelectorAll(".flor");

const modal = document.getElementById("modal");

const cerrarModal = document.getElementById("cerrarModal");

const tituloModal = document.getElementById("tituloModal");

const mensajeModal = document.getElementById("mensajeModal");

const iconoModal = document.getElementById("iconoModal");

const florSecreta = document.getElementById("florSecreta");

const btnNoche = document.getElementById("btnNoche");

const contenedorParticulas = document.getElementById("particulas");


/* =========================
   ESTADO DEL JARDÍN
========================= */

const floresDescubiertas = new Set();

let modoNoche = false;


/* =========================
   ENTRAR AL JARDÍN
========================= */

btnEntrar.addEventListener("click", () => {

    bienvenida.classList.add("oculto");

    jardin.classList.remove("oculto");

    crearParticulas();

});


/* =========================
   ABRIR RECUERDOS
========================= */

flores.forEach(flor => {

    flor.addEventListener("click", () => {

        const id = Number(flor.dataset.id);

        const recuerdo = recuerdos[id];

        if (!recuerdo) return;

        abrirCarta(
            recuerdo.icono,
            recuerdo.titulo,
            recuerdo.mensaje
        );

        floresDescubiertas.add(id);

        flor.classList.add("descubierta");

        verificarFlores();

    });

});


/* =========================
   MOSTRAR CARTA
========================= */

function abrirCarta(icono, titulo, mensaje) {

    iconoModal.textContent = icono;

    tituloModal.textContent = titulo;

    mensajeModal.textContent = mensaje.trim();

    modal.classList.remove("oculto");

}


/* =========================
   CERRAR CARTA
========================= */

cerrarModal.addEventListener("click", cerrarCarta);

modal.addEventListener("click", (evento) => {

    if (evento.target === modal) {
        cerrarCarta();
    }

});

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {
        cerrarCarta();
    }

});

function cerrarCarta() {

    modal.classList.add("oculto");

}


/* =========================
   DESBLOQUEAR FLOR SECRETA
========================= */

function verificarFlores() {

    if (floresDescubiertas.size === 6) {

        florSecreta.classList.remove("oculto");

    }

}


/* =========================
   MENSAJE FINAL
========================= */

florSecreta.addEventListener("click", () => {

    abrirCarta(

        "🌟",

        "La flor más especial",

        `
        Mi amor...

        Has descubierto todas las flores
        que preparé para ti.

        Pero todavía falta algo
        que quiero decirte.

        Este jardín tiene rosas,
        tulipanes, girasoles
        y muchas cosas bonitas.

        Sin embargo...

        Ninguna flor podría representar
        todo lo especial que eres para mí.

        Porque la flor más hermosa
        de este pequeño mundo...

        Siempre serás tú. ❤️

        Te amo, mi princesa.

        Con todo mi corazón.
        `

    );

});


/* =========================
   MODO DÍA Y NOCHE
========================= */

btnNoche.addEventListener("click", () => {

    modoNoche = !modoNoche;

    jardin.classList.toggle("noche", modoNoche);

    btnNoche.textContent = modoNoche ? "☀️" : "🌙";

});


/* =========================
   PARTÍCULAS MÁGICAS
========================= */

function crearParticulas() {

    for (let i = 0; i < 25; i++) {

        const particula = document.createElement("span");

        particula.classList.add("particula");

        particula.textContent = "✨";

        particula.style.left = Math.random() * 100 + "%";

        particula.style.top = Math.random() * 100 + "%";

        particula.style.animationDelay =
            Math.random() * 5 + "s";

        particula.style.animationDuration =
            (3 + Math.random() * 5) + "s";

        contenedorParticulas.appendChild(particula);

    }

}