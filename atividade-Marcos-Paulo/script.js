const body = document.body;
const foto = document.querySelector(".foto");
const textoEstacao = document.getElementById("textoEstacao");
const tituloEstacao = document.getElementById("tituloEstacao");
const listaHabilidades = document.getElementById("listaHabilidades");

function mudarEstacao(estacao) {
    body.className = "";
    body.classList.add(estacao);

    foto.src = `img/zyra-${estacao}.png`;

    textoEstacao.textContent = textos[estacao].textoEstacao;
    tituloEstacao.textContent = textos[estacao].tituloEstacao;

    listaHabilidades.innerHTML = "";
    textos[estacao].habilidades.forEach(h => {
        const li = document.createElement("li");
        li.textContent = h;
        listaHabilidades.appendChild(li);
    });
}

function estacaoInverno() {
    mudarEstacao("inverno");
}

function estacaoVerao() {
    mudarEstacao("verao");
}

function estacaoOutono() {
    mudarEstacao("outono");
}

function estacaoPrimavera() {
    mudarEstacao("primavera");
}


const textos = {
    inverno: {
        tituloEstacao: "Inverno",
        textoEstacao: "No inverno, Zyra não se recolhe. Ela luta. É quando sua vontade de dominar se torna mais selvagem. A cada broto que insiste em nascer apesar do frio, ela sorri, não por afeto, mas porque vê nisso a prova de que a vida não se curva facilmente. Assim como ela.",
        habilidades: [
            "Jardim de Cristal",
            "Farpas da Nevasca",
            "Semente de Neve",
            "Raízes Congelantes",
            "Espinhos de Gelo"
        ]
    },

    verao: {
        tituloEstacao: "Verão",
        textoEstacao: "No verão, Zyra floresce com intensidade. O calor do sol alimenta sua fúria e sua paixão pela dominação. Ela se torna uma força imparável, espalhando suas sementes ardentes e deixando um rastro de destruição por onde passa. O verão é a estação em que Zyra mostra seu verdadeiro poder.",
        habilidades: [
            "Jardim Solar",
            "Farpas de Fogo",
            "Semente Incandescente",
            "Raízes Escaldantes",
            "Espinhos Flamejantes"
        ]
    },

    outono: {
        tituloEstacao: "Outono",
        textoEstacao: "No outono, Zyra se torna ainda mais implacável. As folhas caem, mas sua determinação em dominar o mundo cresce. Ela usa a melancolia da estação para alimentar sua sede de poder, espalhando suas sementes com uma precisão fria e calculista. O outono é a época em que Zyra planeja sua conquista final.",
        habilidades: [
            "Jardim Caído",
            "Farpas Cortantes",
            "Semente Soprada",
            "Raízes Crepitantes",
            "Espinhos Nostálgicos"
        ]
    },

    primavera: {
        tituloEstacao: "Primavera",
        textoEstacao: "Na primavera, Zyra renasce com uma força renovada. As flores desabrocham, e com elas, sua ambição de dominar o mundo se intensifica. Ela vê na primavera uma oportunidade para espalhar suas sementes e conquistar novos territórios. A estação das flores é também a estação da dominação para Zyra.",
        habilidades: [
            "Jardim de Flores",
            "Farpas Floridas",
            "Semente Vital",
            "Raízes Florescentes",
            "Espinhos Vivos"
        ]
    }
};