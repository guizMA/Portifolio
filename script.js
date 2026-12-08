
const traducoes = {

    pt: {
        nav: "PORTFÓLIO CRIATIVO",
        contato: "Contato ↗",

        hero_categoria: "Artista digital & criador de mundos",
        hero_titulo: "Transformando ideias em realidade.",
        hero_descricao: "Sou Guilherme Mendes. Entre traços, movimento e novas dimensões, dou forma à imaginação.",
        hero_botao: "Explore meus trabalhos →",

        portfolio_categoria: "Explore mais",
        portfolio_titulo: "Um universo de possibilidades.",

        categoria_desenhos: "Desenhos digitais ↗",
        categoria_animacoes: "Animações ↗",
        categoria_modelos: "Modelos 3D ↗",
        categoria_jogos: "Jogos ↗",

        explorar: "Explorar mais",

        desenhos_categoria: "Arte e ilustração",
        desenhos_titulo: "Desenhos digitais",
        desenhos_descricao: "Personagens, cenários e histórias que começam com um traço e ganham vida.",

        animacoes_categoria: "Movimento",
        animacoes_titulo: "Animações",
        animacoes_descricao: "Da primeira ideia ao storyboard, transformando conceitos e dando vida a todas as ideias.",

        modelos_categoria: "Formas e dimensões",
        modelos_titulo: "Modelos 3D",
        modelos_descricao: "Da primeira malha ao último detalhe. Objetos e universos criados para todos os tipos de projetos.",

        jogos_categoria: "Criação de mundos",
        jogos_titulo: "Jogos",
        jogos_descricao: "Criando mundos, desenvolvendo histórias e construindo experiências que transportam jogadores para além da realidade.",

        footer_categoria: "Pronto para criar algo?",
        footer_titulo: "Vamos criar algo incrível?",
        footer_direitos: "© Guilherme Mendes — Portfólio Criativo",
        footer_assinatura: "Design, criatividade e tecnologia.",

        sbdg_categoria: "Design gráfico",
        sbdg_titulo: "SBDG",
        sbdg_descricao: "Designs feitos para o Instagram da empresa SBDG.",

    },

    en: {
        nav: "CREATIVE PORTFOLIO",
        contato: "Contact ↗",

        hero_categoria: "Digital artist & world creator",
        hero_titulo: "Turning ideas into reality.",
        hero_descricao: "I'm Guilherme Mendes. Through lines, movement and new dimensions, I give shape to imagination.",
        hero_botao: "Explore my work →",

        portfolio_categoria: "Explore more",
        portfolio_titulo: "A universe of possibilities.",

        categoria_desenhos: "Digital drawings ↗",
        categoria_animacoes: "Animations ↗",
        categoria_modelos: "3D Models ↗",
        categoria_jogos: "Games ↗",

        explorar: "Explore more",

        desenhos_categoria: "Art and illustration",
        desenhos_titulo: "Digital drawings",
        desenhos_descricao: "Characters, environments and stories that start with a simple stroke and come to life.",

        animacoes_categoria: "Motion",
        animacoes_titulo: "Animations",
        animacoes_descricao: "From the first idea to the storyboard, transforming concepts and bringing ideas to life.",

        modelos_categoria: "Shapes and dimensions",
        modelos_titulo: "3D Models",
        modelos_descricao: "From the first mesh to the final detail. Objects and worlds created for all kinds of projects.",

        jogos_categoria: "World creation",
        jogos_titulo: "Games",
        jogos_descricao: "Creating worlds, developing stories and building experiences that transport players beyond reality.",

        footer_categoria: "Ready to create something?",
        footer_titulo: "Let's create something amazing?",
        footer_direitos: "© Guilherme Mendes — Creative Portfolio",
        footer_assinatura: "Design, creativity and technology.",


        sbdg_categoria: "Graphic design",
        sbdg_titulo: "SBDG",
        sbdg_descricao: "Designs created for SBDG company's Instagram.",

    },

    es: {
        nav: "PORTAFOLIO CREATIVO",
        contato: "Contacto ↗",

        hero_categoria: "Artista digital y creador de mundos",
        hero_titulo: "Transformando ideas en realidad.",
        hero_descricao: "Soy Guilherme Mendes. Entre trazos, movimiento y nuevas dimensiones, doy forma a la imaginación.",
        hero_botao: "Explora mis trabajos →",

        portfolio_categoria: "Explora más",
        portfolio_titulo: "Un universo de posibilidades.",

        categoria_desenhos: "Dibujos digitales ↗",
        categoria_animacoes: "Animaciones ↗",
        categoria_modelos: "Modelos 3D ↗",
        categoria_jogos: "Juegos ↗",

        explorar: "Explorar más",

        desenhos_categoria: "Arte e ilustración",
        desenhos_titulo: "Dibujos digitales",
        desenhos_descricao: "Personajes, escenarios e historias que comienzan con un trazo y cobran vida.",

        animacoes_categoria: "Movimiento",
        animacoes_titulo: "Animaciones",
        animacoes_descricao: "Desde la primera idea hasta el storyboard, transformando conceptos y dando vida a las ideas.",

        modelos_categoria: "Formas y dimensiones",
        modelos_titulo: "Modelos 3D",
        modelos_descricao: "Desde la primera malla hasta el último detalle. Objetos y universos creados para todo tipo de proyectos.",

        jogos_categoria: "Creación de mundos",
        jogos_titulo: "Juegos",
        jogos_descricao: "Creando mundos, desarrollando historias y construyendo experiencias que transportan a los jugadores más allá de la realidad.",

        footer_categoria: "¿Listo para crear algo?",
        footer_titulo: "¿Creamos algo increíble?",
        footer_direitos: "© Guilherme Mendes — Portafolio Creativo",
        footer_assinatura: "Diseño, creatividad y tecnología.",

        sbdg_categoria: "Diseño gráfico",
        sbdg_titulo: "SBDG",
        bdg_descricao: "Diseños realizados para el Instagram de la empresa SBDG.",

    }

};


// Detecta o idioma do navegador
function detectarIdioma() {

    const idiomaSalvo = localStorage.getItem("idioma");

    if (idiomaSalvo && traducoes[idiomaSalvo]) {
        return idiomaSalvo;
    }

    const idiomaNavegador = navigator.language.toLowerCase();

    if (idiomaNavegador.startsWith("pt")) {
        return "pt";
    }

    if (idiomaNavegador.startsWith("es")) {
        return "es";
    }

    return "en";
}


// Aplica a tradução
function mudarIdioma(idioma) {

    if (!traducoes[idioma]) return;

    localStorage.setItem("idioma", idioma);

    document.documentElement.lang =
        idioma === "pt" ? "pt-BR" : idioma;

    document.querySelectorAll("[data-i18n]").forEach(elemento => {

        const chave = elemento.getAttribute("data-i18n");

        if (traducoes[idioma][chave]) {
            elemento.textContent = traducoes[idioma][chave];
        }

    });

}


// Inicia o site no idioma correto
document.addEventListener("DOMContentLoaded", () => {
    mudarIdioma(detectarIdioma());
});
