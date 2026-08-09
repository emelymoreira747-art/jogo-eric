/* =====================================================
   CONFIGURAÇÃO
===================================================== */

"use strict";


/* =====================================================
   FUNÇÕES AUXILIARES
===================================================== */

function mostrar(id) {

    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.classList.remove("escondido");
        elemento.style.display = "";
    }

}


function esconder(id) {

    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.classList.add("escondido");
    }

}


function tocarSom(id) {

    const som = document.getElementById(id);

    if (!som) {
        return;
    }

    try {

        som.currentTime = 0;
        som.play().catch(() => {});

    } catch (erro) {

        console.log("Som não disponível:", id);

    }

}


/* =====================================================
   INÍCIO
===================================================== */

function comecar() {

    esconder("inicio");
    mostrar("fase1");

    const musica =
        document.getElementById("musicaJogo");

    if (musica) {

        musica.volume = 0.5;

        musica.play().catch(() => {
            console.log("Música aguardando interação.");
        });

    }

}


/* =====================================================
   PERGUNTAS
===================================================== */

function acertou1() {

    alert("❤️ Acertou!");

    esconder("fase1");
    mostrar("fase2");

}


function acertou2() {

    alert("😍 Acertou de novo!");

    esconder("fase2");
    mostrar("fase3");

}


function acertou3() {

    alert("🥰 Você realmente conhece a Emely!");

    esconder("fase3");
    mostrar("quebra");

}


function errou() {

    alert("😝 Errou! Tenta novamente!");

}


/* =====================================================
   QUEBRA-CABEÇA
===================================================== */

let ordem = [];


function peca(numero) {

    const botoes =
        document.querySelectorAll("#puzzle button");

    ordem.push(numero);

    const botao =
        botoes[numero - 1];

    if (botao) {

        botao.classList.add("pecaEscolhida");

    }


    if (ordem.length !== 4) {
        return;
    }


    if (
        ordem[0] === 1 &&
        ordem[1] === 2 &&
        ordem[2] === 3 &&
        ordem[3] === 4
    ) {

        document.getElementById(
            "resultadoPuzzle"
        ).textContent =
            "🎉 Você montou o coração! ❤️";


        document.getElementById(
            "continuarJogo"
        ).classList.remove("escondido");


        ordem = [];

    } else {

        document.getElementById(
            "resultadoPuzzle"
        ).textContent =
            "😝 Ordem errada! Tente novamente!";


        ordem = [];

        setTimeout(() => {

            botoes.forEach(botao => {

                botao.classList.remove(
                    "pecaEscolhida"
                );

            });

        }, 500);

    }

}


/* =====================================================
   FASE DO GATINHO
===================================================== */

let gatoX = 6;
let gatoY = 74;

let velocidadeY = 0;

let noChao = true;

let jogoTerminou = false;


const plataformas = [

    {
        x: 4,
        y: 82,
        w: 18,
        h: 3
    },

    {
        x: 27,
        y: 74,
        w: 9,
        h: 3
    },

    {
        x: 42,
        y: 65,
        w: 8,
        h: 3
    },

    {
        x: 54,
        y: 56,
        w: 8,
        h: 3
    },

    {
        x: 66,
        y: 47,
        w: 8,
        h: 3
    },

    {
        x: 76,
        y: 38,
        w: 9,
        h: 3
    },

    {
        x: 84,
        y: 29,
        w: 10,
        h: 3
    }

];


function criarPlataformas() {

    const area =
        document.getElementById(
            "plataformas"
        );

    if (!area) {
        return;
    }

    area.innerHTML = "";

    plataformas.forEach(p => {

        const bloco =
            document.createElement("div");

        bloco.className =
            "plataforma";

        bloco.style.left =
            p.x + "%";

        bloco.style.top =
            p.y + "%";

        bloco.style.width =
            p.w + "%";

        bloco.style.height =
            p.h + "%";

        area.appendChild(bloco);

    });

}


function irParaJogo() {

    esconder("quebra");

    mostrar("jogo");

    criarPlataformas();

    reiniciarGato();

}


function reiniciarGato() {

    gatoX = 6;
    gatoY = 74;

    velocidadeY = 0;

    noChao = true;

    jogoTerminou = false;

    atualizarGato();

}


function andarDireita() {

    if (jogoTerminou) {
        return;
    }

    gatoX += 2.5;

    gatoX =
        Math.min(gatoX, 96);

    atualizarGato();

}


function andarEsquerda() {

    if (jogoTerminou) {
        return;
    }

    gatoX -= 2.5;

    gatoX =
        Math.max(gatoX, 1);

    atualizarGato();

}


function pularGato() {

    if (jogoTerminou) {
        return;
    }

    if (!noChao) {
        return;
    }

    noChao = false;

    velocidadeY = -8;

    soltarCoracoes();

}


function atualizarFisica() {

    if (jogoTerminou) {
        return;
    }

    velocidadeY += 0.65;

    gatoY += velocidadeY;

    let pousou = false;


    plataformas.forEach(p => {

        const esquerda =
            gatoX;

        const direita =
            gatoX + 5;


        if (
            direita > p.x &&
            esquerda < p.x + p.w &&
            velocidadeY >= 0 &&
            gatoY <= p.y &&
            gatoY + 8 >= p.y
        ) {

            gatoY =
                p.y - 8;

            velocidadeY = 0;

            noChao = true;

            pousou = true;

        }

    });


    if (!pousou) {
        noChao = false;
    }


    if (gatoY > 100) {

        perdeu();

        return;

    }


    atualizarGato();

    verificarFinalGato();

}


function atualizarGato() {

    const gato =
        document.getElementById(
            "gatoBranco"
        );

    if (!gato) {
        return;
    }

    gato.style.left =
        gatoX + "%";

    gato.style.top =
        gatoY + "%";

}


function perdeu() {

    jogoTerminou = true;

    const aviso =
        document.getElementById(
            "avisoQueda"
        );

    if (aviso) {
        aviso.style.display = "block";
    }


    setTimeout(() => {

        if (aviso) {
            aviso.style.display = "none";
        }

        reiniciarGato();

    }, 1000);

}


function soltarCoracoes() {

    const coracoes =
        document.querySelectorAll(
            ".coracao"
        );

    coracoes.forEach(
        (coracao, indice) => {

            coracao.style.display =
                "block";

            coracao.style.left =
                gatoX +
                indice * 2 +
                "%";

            coracao.style.top =
                gatoY - 3 +
                "%";


            setTimeout(() => {

                coracao.style.display =
                    "none";

            }, 700);

        }
    );

}


function verificarFinalGato() {

    if (
        gatoX >= 84 &&
        gatoY <= 35 &&
        noChao
    ) {

        jogoTerminou = true;

        const mensagem =
            document.getElementById(
                "mensagemJogo"
            );

        if (mensagem) {

            mensagem.textContent =
                "🐱❤️ O gatinho encontrou o caminho!";

        }


        setTimeout(() => {

            esconder("jogo");

            iniciarLabirinto();

        }, 1200);

    }

}


/* =====================================================
   TECLADO DO GATINHO
===================================================== */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "ArrowRight") {

            event.preventDefault();

            andarDireita();

        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            andarEsquerda();

        }

        if (
            event.key === "ArrowUp" ||
            event.key === " "
        ) {

            event.preventDefault();

            pularGato();

        }

    }
);


/* =====================================================
   LOOP
===================================================== */

setInterval(
    atualizarFisica,
    30
);


/* =====================================================
   LABIRINTO
===================================================== */

let labX = 8;
let labY = 88;

let labInicioX = 8;
let labInicioY = 88;

let labFinalX = 87;
let labFinalY = 10;

let desenhandoLabirinto = false;


const paredesLabirinto = [

    {x: 5, y: 80, w: 75, h: 2},
    {x: 5, y: 60, w: 2, h: 22},

    {x: 20, y: 60, w: 2, h: 15},
    {x: 20, y: 73, w: 30, h: 2},

    {x: 48, y: 45, w: 2, h: 30},
    {x: 30, y: 45, w: 20, h: 2},

    {x: 30, y: 30, w: 2, h: 17},
    {x: 30, y: 30, w: 35, h: 2},

    {x: 63, y: 20, w: 2, h: 12},
    {x: 63, y: 20, w: 25, h: 2},

    {x: 86, y: 20, w: 2, h: 45},

    {x: 65, y: 63, w: 23, h: 2},
    {x: 65, y: 63, w: 2, h: 17}

];


function iniciarLabirinto() {

    mostrar("labirintoFase");

    labX = labInicioX;
    labY = labInicioY;

    criarParedesLabirinto();

    atualizarJogadorLabirinto();

}


function criarParedesLabirinto() {

    const area =
        document.getElementById(
            "paredesLabirinto"
        );

    if (!area) {
        return;
    }

    area.innerHTML = "";


    paredesLabirinto.forEach(p => {

        const parede =
            document.createElement("div");

        parede.className =
            "paredeLabirinto";

        parede.style.left =
            p.x + "%";

        parede.style.top =
            p.y + "%";

        parede.style.width =
            p.w + "%";

        parede.style.height =
            p.h + "%";

        area.appendChild(parede);

    });

}


function atualizarJogadorLabirinto() {

    const jogador =
        document.getElementById(
            "jogadorLabirinto"
        );

    if (!jogador) {
        return;
    }

    jogador.style.left =
        labX + "%";

    jogador.style.top =
        labY + "%";

}


function moverLabirinto(dx, dy) {

    const novoX =
        labX + dx;

    const novoY =
        labY + dy;


    if (
        novoX < 3 ||
        novoX > 94 ||
        novoY < 3 ||
        novoY > 94
    ) {

        return;

    }


    if (
        bateuParede(
            novoX,
            novoY
        )
    ) {

        return;

    }


    labX = novoX;
    labY = novoY;

    atualizarJogadorLabirinto();

    verificarChegadaLabirinto();

}


function bateuParede(x, y) {

    const tamanho = 3;


    for (
        const p of paredesLabirinto
    ) {

        const px =
            p.x;

        const py =
            p.y;

        const pw =
            p.w;

        const ph =
            p.h;


        if (
            x + tamanho > px &&
            x < px + pw &&
            y + tamanho > py &&
            y < py + ph
        ) {

            return true;

        }

    }


    return false;

}


function verificarChegadaLabirinto() {

    const distancia =
        Math.hypot(
            labX - labFinalX,
            labY - labFinalY
        );


    if (distancia < 8) {

        const mensagem =
            document.getElementById(
                "mensagemLabirinto"
            );

        if (mensagem) {

            mensagem.textContent =
                "❤️ Você encontrou o gatinho!";

        }


        setTimeout(() => {

            esconder("labirintoFase");

            iniciarFaseMonstro();

        }, 1000);

    }

}


/* =====================================================
   CONTROLE POR TECLADO DO LABIRINTO
===================================================== */

document.addEventListener(
    "keydown",
    event => {

        if (
            document
                .getElementById(
                    "labirintoFase"
                )
                ?.classList.contains(
                    "escondido"
                )
        ) {

            return;

        }


        const velocidade = 2;


        if (event.key === "ArrowRight") {

            moverLabirinto(
                velocidade,
                0
            );

        }


        if (event.key === "ArrowLeft") {

            moverLabirinto(
                -velocidade,
                0
            );

        }


        if (event.key === "ArrowUp") {

            moverLabirinto(
                0,
                -velocidade
            );

        }


        if (event.key === "ArrowDown") {

            moverLabirinto(
                0,
                velocidade
            );

        }

    }
);


/* =====================================================
   CONTROLE POR TOQUE / ARRASTAR
===================================================== */

let toqueX = 0;
let toqueY = 0;


const labirintoElemento =
    document.getElementById(
        "labirinto"
    );


if (labirintoElemento) {

    labirintoElemento.addEventListener(
        "pointerdown",
        event => {

            desenhandoLabirinto = true;

            toqueX = event.clientX;
            toqueY = event.clientY;

        }
    );


    labirintoElemento.addEventListener(
        "pointermove",
        event => {

            if (!desenhandoLabirinto) {
                return;
            }


            const dx =
                event.clientX - toqueX;

            const dy =
                event.clientY - toqueY;


            if (
                Math.abs(dx) > 5 ||
                Math.abs(dy) > 5
            ) {

                const escala = 0.08;

                moverLabirinto(
                    dx * escala,
                    dy * escala
                );


                toqueX =
                    event.clientX;

                toqueY =
                    event.clientY;

            }

        }
    );


    labirintoElemento.addEventListener(
        "pointerup",
        () => {

            desenhandoLabirinto = false;

        }
    );


    labirintoElemento.addEventListener(
        "pointercancel",
        () => {

            desenhandoLabirinto = false;

        }
    );

}


/* =====================================================
   FASE DO MONSTRO
===================================================== */

let batalhaX = 10;
let batalhaY = 72;

let monstroX = 70;
let monstroY = 30;

let vidaGatoAtual = 100;
let vidaMonstroAtual = 100;

let monstroDirecaoX = 1;
let monstroDirecaoY = 1;

let batalhaAtiva = false;

let ultimoAtaque = 0;


function iniciarFaseMonstro() {

    mostrar("faseMonstro");

    batalhaAtiva = true;

    batalhaX = 10;
    batalhaY = 72;

    monstroX = 70;
    monstroY = 30;

    vidaGatoAtual = 100;
    vidaMonstroAtual = 100;

    atualizarBatalha();

}


function atualizarBatalha() {

    const gato =
        document.getElementById(
            "gatoAtirador"
        );

    const monstro =
        document.getElementById(
            "monstro"
        );


    if (gato) {

        gato.style.left =
            batalhaX + "%";

        gato.style.top =
            batalhaY + "%";

    }


    if (monstro) {

        monstro.style.left =
            monstroX + "%";

        monstro.style.top =
            monstroY + "%";

    }


    const vidaGato =
        document.getElementById(
            "vidaGato"
        );

    const vidaMonstro =
        document.getElementById(
            "vidaMonstro"
        );


    if (vidaGato) {

        vidaGato.style.width =
            vidaGatoAtual + "%";

    }


    if (vidaMonstro) {

        vidaMonstro.style.width =
            vidaMonstroAtual + "%";

    }

}


/* =====================================================
   MOVIMENTO DO MONSTRO
===================================================== */

function atualizarMonstro() {

    if (!batalhaAtiva) {
        return;
    }


    monstroX +=
        monstroDirecaoX * 0.35;

    monstroY +=
        monstroDirecaoY * 0.18;


    if (
        monstroX > 78 ||
        monstroX < 55
    ) {

        monstroDirecaoX *= -1;

    }


    if (
        monstroY > 65 ||
        monstroY < 18
    ) {

        monstroDirecaoY *= -1;

    }


    atacarGatoMonstro();

    atualizarBatalha();

}


setInterval(
    atualizarMonstro,
    30
);


/* =====================================================
   MOVIMENTO DO GATO NA BATALHA
===================================================== */

function moverGatoBatalha(direcao) {

    if (!batalhaAtiva) {
        return;
    }


    if (direcao === "direita") {

        batalhaX += 3;

    }


    if (direcao === "esquerda") {

        batalhaX -= 3;

    }


    batalhaX =
        Math.max(
            2,
            Math.min(
                batalhaX,
                88
            )
        );


    atualizarBatalha();

}


function pularBatalha() {

    if (!batalhaAtiva) {
        return;
    }


    batalhaY -= 8;


    if (batalhaY < 10) {
        batalhaY = 10;
    }


    atualizarBatalha();


    setTimeout(() => {

        batalhaY += 8;

        if (batalhaY > 75) {
            batalhaY = 75;
        }

        atualizarBatalha();

    }, 300);

}


/* =====================================================
   ATAQUE DO GATO
===================================================== */

function atirarLuz() {

    if (!batalhaAtiva) {
        return;
    }


    const agora =
        Date.now();


    if (
        agora - ultimoAtaque <
        400
    ) {

        return;

    }


    ultimoAtaque = agora;


    tocarSom("somTiro");


    criarBolaDeLuz();

}


function criarBolaDeLuz() {

    const arena =
        document.getElementById(
            "arenaMonstro"
        );


    if (!arena) {
        return;
    }


    const bola =
        document.createElement("div");


    bola.className =
        "bolaLuz";


    bola.style.left =
        (batalhaX + 7) + "%";


    bola.style.top =
        (batalhaY + 3) + "%";


    arena.appendChild(bola);


    let posicao =
        batalhaX + 7;


    const intervalo =
        setInterval(() => {

            posicao += 2.5;

            bola.style.left =
                posicao + "%";


            if (
                posicao >=
                monstroX
            ) {

                clearInterval(
                    intervalo
                );

                bola.remove();

                acertarMonstro();

            }


            if (posicao > 100) {

                clearInterval(
                    intervalo
                );

                bola.remove();

            }

        }, 30);

}


/* =====================================================
   DANO NO MONSTRO
===================================================== */

function acertarMonstro() {

    if (!batalhaAtiva) {
        return;
    }


    vidaMonstroAtual -= 20;

    vidaMonstroAtual =
        Math.max(
            0,
            vidaMonstroAtual
        );


    tocarSom("somAcerto");

    efeitoDano(
        monstroX,
        monstroY
    );


    const monstro =
        document.getElementById(
            "monstro"
        );


    if (monstro) {

        monstro.classList.add(
            "recebendoDano"
        );


        setTimeout(() => {

            monstro.classList.remove(
                "recebendoDano"
            );

        }, 200);

    }


    atualizarBatalha();


    if (
        vidaMonstroAtual <= 0
    ) {

        matarMonstro();

    }

}


/* =====================================================
   MONSTRO ATACA
===================================================== */

function atacarGatoMonstro() {

    const distancia =
        Math.hypot(
            batalhaX - monstroX,
            batalhaY - monstroY
        );


    if (distancia > 25) {
        return;
    }


    const agora =
        Date.now();


    if (
        agora - ultimoAtaque <
        1000
    ) {

        return;

    }


    ultimoAtaque = agora;


    vidaGatoAtual -= 7;

    vidaGatoAtual =
        Math.max(
            0,
            vidaGatoAtual
        );


    tocarSom("somDano");

    efeitoDano(
        batalhaX,
        batalhaY
    );


    atualizarBatalha();


    if (
        vidaGatoAtual <= 0
    ) {

        derrotadoGato();

    }

}


/* =====================================================
   EFEITO DE DANO
===================================================== */

function efeitoDano(x, y) {

    const arena =
        document.getElementById(
            "arenaMonstro"
        );


    if (!arena) {
        return;
    }


    const efeito =
        document.createElement("div");


    efeito.className =
        "efeitoDano";


    efeito.textContent =
        "✨";


    efeito.style.left =
        x + "%";


    efeito.style.top =
        y + "%";


    arena.appendChild(efeito);


    setTimeout(() => {

        efeito.remove();

    }, 500);

}


/* =====================================================
   MONSTRO MORRE
===================================================== */

function matarMonstro() {

    batalhaAtiva = false;

    tocarSom("somVitoria");


    const monstro =
        document.getElementById(
            "monstro"
        );


    if (monstro) {

        monstro.classList.add(
            "monstroDerrotado"
        );

    }


    const mensagem =
        document.getElementById(
            "mensagemMonstro"
        );


    if (mensagem) {

        mensagem.textContent =
            "🎉 Você derrotou o monstro! O gatinho está salvo! ❤️";

    }


    setTimeout(() => {

        esconder("faseMonstro");

        abrirMemoria();

    }, 1800);

}


/* =====================================================
   GATO DERROTADO
===================================================== */

function derrotadoGato() {

    batalhaAtiva = false;


    const mensagem =
        document.getElementById(
            "mensagemMonstro"
        );


    if (mensagem) {

        mensagem.textContent =
            "💔 O gatinho ficou sem energia... tente novamente!";

    }


    setTimeout(() => {

        iniciarFaseMonstro();

    }, 1500);

}


/* =====================================================
   TECLADO DA BATALHA
===================================================== */

document.addEventListener(
    "keydown",
    event => {

        const fase =
            document.getElementById(
                "faseMonstro"
            );


        if (
            !fase ||
            fase.classList.contains(
                "escondido"
            )
        ) {

            return;

        }


        if (
            event.key === "ArrowRight"
        ) {

            event.preventDefault();

            moverGatoBatalha(
                "direita"
            );

        }


        if (
            event.key === "ArrowLeft"
        ) {

            event.preventDefault();

            moverGatoBatalha(
                "esquerda"
            );

        }


        if (
            event.key === "ArrowUp"
        ) {

            event.preventDefault();

            pularBatalha();

        }


        if (
            event.key === " "
        ) {

            event.preventDefault();

            atirarLuz();

        }

    }
);


/* =====================================================
   MEMÓRIA
===================================================== */

const fotosMemoria = [

    "foto1.jpg",
    "foto2.jpg",
    "foto3.jpg",
    "foto4.jpg"

];


let primeiraCarta = null;
let segundaCarta = null;

let bloqueado = false;

let paresEncontrados = 0;


function abrirMemoria() {

    esconder("jogo");
    esconder("labirintoFase");
    esconder("faseMonstro");

    mostrar("memoria");

    iniciarMemoria();

}


function iniciarMemoria() {

    const area =
        document.getElementById(
            "cartas"
        );


    if (!area) {
        return;
    }


    area.innerHTML = "";

    primeiraCarta = null;
    segundaCarta = null;

    bloqueado = false;

    paresEncontrados = 0;


    const resultado =
        document.getElementById(
            "resultadoMemoria"
        );


    if (resultado) {
        resultado.textContent = "";
    }


    let lista = [

        ...fotosMemoria,
        ...fotosMemoria

    ];


    lista.sort(
        () => Math.random() - 0.5
    );


    lista.forEach(foto => {

        const carta =
            document.createElement(
                "div"
            );


        carta.className =
            "carta";


        carta.dataset.foto =
            foto;


        carta.innerHTML = `

            <div class="verso">
                ❤️
            </div>

            <div class="frente">

                <img
                    src="${foto}"
                    alt="Foto"
                >

            </div>

        `;


        carta.addEventListener(
            "click",
            () => virarCarta(carta)
        );


        area.appendChild(carta);

    });

}


function virarCarta(carta) {

    if (bloqueado) {
        return;
    }


    if (
        carta.classList.contains(
            "virada"
        )
    ) {

        return;

    }


    carta.classList.add(
        "virada"
    );


    if (!primeiraCarta) {

        primeiraCarta =
            carta;

        return;

    }


    segundaCarta =
        carta;


    verificarPar();

}


function verificarPar() {

    if (
        !primeiraCarta ||
        !segundaCarta
    ) {

        return;

    }


    if (
        primeiraCarta.dataset.foto ===
        segundaCarta.dataset.foto
    ) {

        paresEncontrados++;


        primeiraCarta.classList.add(
            "encontrada"
        );

        segundaCarta.classList.add(
            "encontrada"
        );


        primeiraCarta = null;
        segundaCarta = null;


        if (
            paresEncontrados ===
            fotosMemoria.length
        ) {

            const resultado =
                document.getElementById(
                    "resultadoMemoria"
                );


            if (resultado) {

                resultado.textContent =
                    "❤️ Todas as lembranças encontradas!";

            }


            bloqueado = true;


            setTimeout(
                iniciarSurpresaFinal,
                1500
            );

        }


    } else {

        bloqueado = true;


        setTimeout(() => {

            if (primeiraCarta) {

                primeiraCarta.classList.remove(
                    "virada"
                );

            }


            if (segundaCarta) {

                segundaCarta.classList.remove(
                    "virada"
                );

            }


            primeiraCarta = null;
            segundaCarta = null;

            bloqueado = false;

        }, 900);

    }

}


/* =====================================================
   FINAL
===================================================== */

function iniciarSurpresaFinal() {

    esconder("memoria");

    const final =
        document.getElementById(
            "finalGatinhos"
        );


    if (!final) {
        return;
    }


    final.classList.remove(
        "escondido"
    );


    const gato1 =
        document.getElementById(
            "gatoFinal1"
        );


    const gato2 =
        document.getElementById(
            "gatoFinal2"
        );


    if (gato1) {

        gato1.style.left =
            "5%";

    }


    if (gato2) {

        gato2.style.left =
            "80%";

    }


    setTimeout(() => {

        if (gato1) {
            gato1.style.left =
                "43%";
        }


        if (gato2) {
            gato2.style.left =
                "53%";
        }

    }, 300);


    setTimeout(() => {

        const surpresa =
            document.getElementById(
                "surpresaFinal"
            );


        if (surpresa) {

            surpresa.classList.add(
                "aparecer"
            );

        }

    }, 2200);

}