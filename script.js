// Array de dados JSON embutido. Com a lista completa e corrigida.
const dadosCarros = [
    {
        "nome": "Ferrari F80",
        "img": "ferrari-f80.jpg", // Nome do arquivo de imagem. Certifique-se de que o asset esteja correto.
        "descricao": "O **F80** é o hipercarro híbrido sucessor do LaFerrari. Entrega 1.200 cavalos de potência, atinge 100 km/h em 2,15s e tem velocidade máxima de 350 km/h, sendo uma peça de colecionador com apenas 799 unidades.",
        "link": "https://www.ferrari.com/en-EN/auto/f80"
    },
    {
        "nome": "Audi Q8",
        "img": "Q8-26.png",
        "descricao": "O **Q8** combina a elegância de um coupé de quatro portas com a versatilidade de um SUV. É o topo de linha da Audi nesse segmento, ideal para quem busca performance no dia a dia.",
        "link": "https://www.audiusa.com/en/models/q8/q8/2026/overview/"
    },
    {
        "nome": "BMW iX (xDrive40)",
        "img": "bmw-ix-black.png",
        "descricao": "O **iX** é o SUV elétrico que redefine o luxo na era digital. Com design futurista, interior minimalista e tecnologia de ponta, é o ponto de entrada para o alto luxo sustentável.",
        "link": "https://www.bmwusa.com/vehicles/bmw-i-series/ix/bmw-ix.html"
    },
    {
        "nome": "Lexus LX 600",
        "img": "Lexus-LX-600.png",
        "descricao": "O **LX 600** é o SUV de ultra luxo e o topo de linha da Lexus. Focado em conforto supremo e capacidade off-road robusta, é a personificação da sofisticação japonesa.",
        "link": "https://www.lexus.com/models/LX"
    },
    {
        "nome": "Panamera 4 E-Hybrid (2026)",
        "img": "Panamera-4-E-Hybrid-2026.png",
        "descricao": "O **Panamera 4 E-Hybrid 2026** combina luxo, desempenho esportivo e eficiência sustentável. É a prova de que a eletrificação pode coexistir com a tradição da Porsche.",
        "link": "https://www.porsche.com/brazil/pt/models/panamera/panamera-models/panamera-4-e-hybrid/"
    },
    {
        "nome": "Mercedes-AMG S 63 E Performance",
        "img": "mercedes-amg-s-63-white.png",
        "descricao": "A união perfeita entre a elegância da Classe S e o desempenho brutal da AMG. Este sedã redefine o luxo de alta performance com sua tecnologia híbrida.",
        "link": "https://www.mercedes-amg.com/en/s-class-sedan"
    },
    {
        "nome": "Aston Martin DB12",
        "img": "aston_martin_db12.png",
        "descricao": "O **DB12** é um 'Super Tourer', o mais completo da história da Aston Martin. Combina um motor V8 biturbo potente com design britânico atemporal e um interior artesanal.",
        "link": "https://www.astonmartin.com/en/models/db12"
    },
    {
        "nome": "Bentley Continental GT Speed",
        "img": "bentley-continental-gt-speed.png",
        "descricao": "O **Continental GT Speed** representa a força máxima da Bentley em um Gran Tourer. É a união perfeita entre o desempenho extremo e o artesanato inigualável, com motor W12.",
        "link": "https://www.bentleymotors.com/en/models/continental-gt/continental-gt-speed.html"
    },
    {
        "nome": "Lamborghini Urus",
        "img": "Lamborghini-Urus.png",
        "descricao": "O **Lamborghini Urus** é o Super SUV que chocou o mercado, combinando o DNA agressivo e o desempenho insano da Lamborghini com a praticidade de um utilitário.",
        "link": "https://www.lamborghini.com/en-en/models/urus#val-ht"
    },
    {
        "nome": "Bugatti Veyron",
        "img": "Bugatti-Veyron.png",
        "descricao": "O **Veyron** é uma lenda, pioneiro na quebra da barreira das 400 km/h. É um ícone de engenharia e potência extrema, o epítome do luxo e exclusividade.",
        "link": "https://www.bugatti.com/en/classic-icons/bugatti-veyron-technology",
    }, // <--- VÍRGULA AQUI!
    // --- Novos Carros Adicionados ---
    {
        "nome": "Rolls-Royce Spectre",
        "img": "rolls-royce-spectre.webp",
        "descricao": "O **Spectre** é o primeiro cupê elétrico de ultra luxo da Rolls-Royce. Representa a elegância atemporal, o silêncio supremo e o futuro da marca, mantendo a experiência 'on-a-cloud' (em uma nuvem).",
        "link": "https://www.rolls-roycemotorcars.com/en-GB/spectre.html"
    },
    {
        "nome": "McLaren 750S",
        "img": "mclaren-750s.jpg",
        "descricao": "O **750S** é a evolução do aclamado 720S. Leve, potente e com foco na aerodinâmica, é o ápice da performance de supercarros modernos da McLaren.",
        "link": "https://www.mclaren.com/en/supercars/750s/"
    },
    {
        "nome": "Tesla Model S Plaid",
        "img": "tesla-model-s-plaid.jpg",
        "descricao": "O **Model S Plaid** é um sedã elétrico de alto luxo com performance de hipercarro. Atinge 100 km/h em menos de 2,1s, sendo um marco em tecnologia e velocidade na eletromobilidade.",
        "link": "https://www.tesla.com/models/design#plaid"
    },
    {
        "nome": "Koenigsegg Regera",
        "img": "koenigsegg-regera.jpg",
        "descricao": "O **Regera** é um 'Mega Carro' com potência superior a 1 megawatt. Com seu sistema Koenigsegg Direct Drive, é um híbrido de produção limitada focado em luxo e velocidade de ponta.",
        "link": "https://www.koenigsegg.com/model/regera"
    },
    {
        "nome": "Ferrari SF90 Stradale",
        "img": "ferrari-sf90-stradale.webp",
        "descricao": "O **SF90 Stradale** é o primeiro PHEV (híbrido plug-in) de produção em série da Ferrari. Combina um V8 turbo com três motores elétricos para mais de 1000 cv de potência total.",
        "link": "https://www.ferrari.com/en-EN/auto/sf90-stradale"
    },
    // --- Novas Motos de Luxo Adicionadas ---
    {
        "nome": "Ducati Panigale V4 R",
        "img": "ducati-panigale-v4r.jpg",
        "descricao": "A **Panigale V4 R** é a expressão máxima da tecnologia de corrida da Ducati. Uma superbike de edição limitada, focada puramente em desempenho na pista com seus 240,5 cv.",
        "link": "https://www.ducati.com/ww/en/bikes/panigale/panigale-v4-r"
    },
    {
        "nome": "Harley-Davidson CVO Road Glide",
        "img": "harley-cvo-road-glide.jpg",
        "descricao": "O topo de linha da Harley. A **CVO Road Glide** combina luxo customizado de fábrica, tecnologia premium e o motor Milwaukee-Eight 117 para o máximo em touring de longa distância.",
        "link": "https://www.harley-davidson.com/us/en/motorcycles/cvo-road-glide.html"
    },
    {
        "nome": "BMW M 1000 RR",
        "img": "bmw-m1000rr.jpg",
        "descricao": "A **M 1000 RR** é a primeira moto da linha 'M' da BMW. Desenvolvida para homologação em corridas, é uma superesportiva com fibra de carbono e foco extremo em desempenho.",
        "link": "https://www.bmw-motorrad.pt/pt/models/sport/m1000rr.html"
    }
];

// 1. Obtenção de Elementos
const cardContainer = document.getElementById("card-container");
const campoBusca = document.getElementById("campo-busca");
const botaoBusca = document.getElementById("botao-busca");
const heroSection = document.getElementById("hero-section");
const mensagemVazia = document.getElementById("mensagem-vazia");


// 2. Função de Renderização
function renderizarCards(dados) {
    // Limpa o container
    cardContainer.innerHTML = "";
    // Oculta/Exibe mensagem de "Nenhum resultado"
    if (dados.length === 0) {
        mensagemVazia.style.display = 'block';
    } else {
        mensagemVazia.style.display = 'none';
        
        // Cria e insere os cards
        dados.forEach(dado => {
            const article = document.createElement("article");
            article.classList.add("card");
            article.innerHTML = `
                <img src="assets/${dado.img}" alt="${dado.nome}" class="article-img">
                <h2>${dado.nome}</h2>
                <p>${dado.descricao}</p>
                <a href="${dado.link}" target="_blank" class="btn-ficha">Ver Ficha Técnica</a>
            `;
            cardContainer.appendChild(article);
        });
    }
}

// 3. Função de Filtragem (Busca)
function filtrarCards() {
    // 3a. Oculta a seção Hero ao iniciar a busca
    heroSection.style.display = 'none';

    const termoBusca = campoBusca.value.toLowerCase().trim();

    // Se o termo de busca estiver vazio, exibe todos os carros e a seção Hero
    if (termoBusca === "") {
        heroSection.style.display = 'flex'; // Exibe a hero novamente
        renderizarCards(dadosCarros);
        return;
    }
    
    // Filtra os dados com base no nome ou descrição
    const dadosFiltrados = dadosCarros.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    
    renderizarCards(dadosFiltrados);
}

// 4. Inicialização e Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // 4a. Exibe todos os cards na carga inicial (caso queira ver todos por padrão)
    // Se você não quiser ver nenhum card inicialmente, remova a linha abaixo.
    renderizarCards(dadosCarros); 

    // 4b. Evento de clique para o botão (corrigindo o erro no button)
    botaoBusca.addEventListener('click', filtrarCards);

    // 4c. Evento de tecla no input para busca dinâmica (opcional, mas muito útil)
    campoBusca.addEventListener('keyup', filtrarCards);
});