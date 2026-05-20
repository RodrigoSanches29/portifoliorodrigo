'use strict'

const links = document.querySelectorAll(".navlinks a");
const som = document.getElementById("clickSound");

if (links.length > 0 && som) {

    links.forEach(link => {

        link.addEventListener("click", (e) => {

            e.preventDefault();

            const destino = link.href;

            som.currentTime = 0;
            som.play();

            setTimeout(() => {
                window.location.href = destino;
            }, 300);

        });

    });
}
    const icone = document.getElementById("iconeLink");

if (icone) {

    icone.addEventListener("click", (e) => {

        e.preventDefault();

        const destino = icone.href;

        const som = new Audio("audio/stardew.mp3");

        som.play();

        setTimeout(() => {

            window.location.href = destino;

        }, 500);

    });

}
'use strict'


const projetos = document.querySelectorAll(".botao");

projetos.forEach(botao => {

    botao.addEventListener("click", (e) => {

        e.preventDefault();

        const destino = botao.href;

        const som = new Audio("audio/picareta.mp3");

        som.play();

        setTimeout(() => {

            window.location.href = destino;

        }, 900);

    });
    const copyright = document.querySelector(".somCopyright");

if (copyright) {

    copyright.addEventListener("click", () => {

        const som = new Audio("audio/eee.mp3");

        som.play();

    });

}

});