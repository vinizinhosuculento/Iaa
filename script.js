const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Você está em um evento de tecnologia na sua cidade e, no palco, um dos maiores especialistas em IA apresenta uma nova ferramenta que consegue responder a perguntas, criar imagens e até compor músicas personalizadas. O que você pensa ao ver isso pela primeira vez?",
        alternativas: [
            {
                texto: "Isso é impressionante! A IA pode transformar totalmente como criamos e interagimos.",
                afirmacao: "Ficou fascinado com as possibilidades criativas e quis saber mais sobre como aplicar IA na sua vida profissional."
            },
            {
                texto: "Isso é preocupante. Como as máquinas podem substituir o que é tão humano?",
                afirmacao: "Se sentiu desconfortável com a ideia de depender de máquinas para tarefas criativas."
            }
        ]
    },
    {
        enunciado: "No evento, você assiste a uma palestra sobre como a IA pode ajudar em áreas como medicina, educação e até direito. Após a palestra, o apresentador pede que você escreva um pequeno artigo sobre o impacto da IA no futuro da educação. O que você faz?: [
            {
                texto: "Pesquisa sobre o impacto da IA usando uma plataforma de pesquisa de IA, que resume artigos, tendências e estatísticas.",
                afirmacao: "Percebeu como a IA pode ser útil para economizar tempo e facilitar a compreensão de tópicos complexos"
            },
            {
                texto: "Escreve o artigo com base nas anotações da palestra e nos seus próprios conhecimentos sobre o tema.",
                afirmacao: "Aproveitou a oportunidade para trabalhar de forma mais autônoma, confiando nas suas próprias fontes e habilidades."
            }
        ]
    },
    {
        enunciado: "Após a elaboração do trabalho escrito, a professora realizou um debate entre a turma para entender como foi realizada a pesquisa e escrita. Nessa conversa, como você se posiciona?",
        alternativas: [
            {
                texto: "Defende a ideia de que a IA pode criar novas oportunidades de emprego e melhorar habilidades humanas.",
                afirmacao: "Vem impulsionando a inovação na área de IA e luta para abrir novos caminhos profissionais com IA."
            },
            {
                texto: "Me preocupo com as pessoas que perderão seus empregos para máquinas e defendo a importância de proteger os trabalhadores.",
                afirmacao: "Sua preocupação com as pessoas motivou a criar um grupo de estudos entre trabalhadores para discutir meios de utilização de IA de forma ética."
            }
        ]
    },
    {
        enunciado: "Você participa de uma discussão com colegas e o professor sobre os prós e contras da IA no ensino. Durante a conversa, qual é a sua posição?",
        alternativas: [
            {
                texto: "A IA pode revolucionar o ensino, criando um aprendizado mais personalizado e acessível a todos.",
                afirmacao: "Você acredita que a IA tem o potencial de democratizar a educação e abrir novas oportunidades de aprendizado para diferentes perfis de alunos."
            },
            {
                texto: "A IA pode tornar o ensino mais impessoal, afetando negativamente a relação entre alunos e professores.",
                afirmacao: "Você defende que o ensino humano e a interação social ainda são essenciais, e a IA deve ser usada de maneira complementar, não substitutiva."
            }
        ]
    },
    {
        enunciado: "Durante um projeto em grupo de ciências, um dos membros usa uma IA para escrever toda a pesquisa. Ao analisar o trabalho, você percebe que ele está praticamente idêntico ao gerado pelo chat. Como você reage?",
        alternativas: [
            {
                texto: "Não vejo problema nisso, já que a IA fez um bom trabalho e foi rápido. Isso facilita bastante.",
                afirmacao: "Você se acostumou a usar IA como uma ferramenta padrão e sente que ela pode agilizar muitas tarefas."
            },
            {
                texto: "A IA é útil, mas é preciso garantir que o trabalho tenha a nossa própria voz e contribuições.",
                afirmacao: "Você entende que a IA pode ser um excelente auxiliar, mas que a revisão e personalização são essenciais para garantir autenticidade no trabalho."
        ]
    },
];

let atual = 0;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    const perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas(perguntaAtual);
}

function mostraAlternativas(perguntaAtual) {
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativa = document.createElement("button");
        botaoAlternativa.textContent = alternativa.texto;
        botaoAlternativa.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativa);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    historiaFinal += opcaoSelecionada.afirmacao + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
