const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("show");
    });

    document.querySelectorAll(".nav a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("show");
        });
    });
}

const places = [
    {
        name: "Travessia dos Venezianos",
        category: "Cultura",
        description: "Ruazinha histórica com casinhas coloridas dos anos 1930, bares e clima boêmio (aberta 24h; o movimento costuma ser maior nas noites de sexta e sábado).",
        image: "imagem/travessa-venezianos.jpg",
        location: "Centro Histórico",
        address: "Rua dos Andradas, 736",
        hours: "Editar horário",
        price: "Consultar valores"
    },
    {
        name: "Farol Santander",
        category: "Cultura",
        description: "Centro cultural instalado em um prédio histórico, com exposições de arte, experiências interativas e atividades culturais.",
        image: "imagem/farol-santander.jpg",
        location: "Centro Histórico",
        address: "Rua Sete de Setembro, 1028",
        hours: "Terça a sábado, das 10h às 19h. Domingo e feriados, das 11h às 18h. Fechado às segundas.",
        price: "Entrada gratuita para visitação; eventos especiais podem ser pagos."
    },
    {
        name: "Fundação Iberê",
        category: "Cultura",
        description: "Espaço cultural com exposições de arte e atividades educativas.",
        image: "imagem/fundacao-ibere.jpg",
        location: "Cristal",
        address: "Av. Padre Cacique, 2000",
        hours: "Editar horário",
        price: "Consultar valores"
    },
    {
        name: "Agridoce Café",
        category: "Gastronomia",
        description: "Cafeteria conhecida pela decoração criativa e aconchegante, com opções de cafés, doces, bolos e lanches.",
        image: "imagem/agridoce-cafe.webp",
        location: "Cidade Baixa",
        address: "Rua Sarmento Leite, 1024",
        hours: "Terça a sexta, das 12h às 21h. Sábado e domingo, das 11h às 21h. Fechado às segundas.",
        price: "Consumo pago; valores variam conforme o pedido."
    },
    {
        name: "Sayuri",
        category: "Gastronomia",
        description: "Restaurante japonês tradicional localizado no segundo andar do Mercado Público. É conhecido pelos sushis, yakisobas e pratos da culinária oriental.",
        image: "imagem/sayuri.jpg",
        location: "Centro Histórico",
        address: "Mercado Público, 2º andar, lojas 68 e 70, Largo Glênio Peres, s/nº",
        hours: "Segunda a sábado, das 11h às 16h. Fechado aos domingos.",
        price: "Consumo pago; valores variam conforme o prato."
    },
    {
        name: "Tudo Pelo Social",
        category: "Gastronomia",
        description: "Restaurante tradicional da Cidade Baixa, famoso pelas porções generosas, à la minuta, filé à parmegiana e buffet no almoço.",
        image: "imagem/tudo-pelo-social.webp",
        location: "Cidade Baixa",
        address: "Rua João Alfredo, 420",
        hours: "Segunda a sexta, das 11h às 14h45 e das 18h às 22h45. Sábados e domingos, das 11h às 15h30 e das 18h às 22h45.",
        price: "Consumo pago; buffet livre a partir de R$ 32, conforme o cardápio publicado pelo restaurante."
    },
    {
        name: "Parque Farroupilha (Redenção)",
        category: "Passeios",
        description: "Um dos parques mais conhecidos da cidade, ideal para caminhar e relaxar.",
        image: "imagem/redencao.png",
        location: "Farroupilha",
        address: "Av. João Pessoa",
        hours: "Acesso público",
        price: "Gratuito"
    },
    {
        name: "Orla do Guaíba",
        category: "Passeios",
        description: "Um espaço para caminhar, andar de bicicleta e apreciar a paisagem.",
        image: "imagem/orla.jpg",
        location: "Centro",
        address: "Orla do Guaíba",
        hours: "Acesso público",
        price: "Gratuito"
    },
    {
        name: "Jardim Botânico",
        category: "Passeios",
        description: "Uma área verde para conhecer diferentes espécies de plantas e aproveitar a natureza.",
        image: "imagem/jardim-botanico.jpg",
        location: "Jardim Botânico",
        address: "Rua Dr. Salvador França, 1427",
        hours: "Editar horário",
        price: "Consultar valores"
    },
    {
        name: "Cinemateca Capitólio",
        category: "Destinos noturnos",
        description: "Cinema e centro cultural instalado em um prédio histórico de Porto Alegre. Possui sessões de filmes, exposições e atividades ligadas à preservação da memória audiovisual.",
        image: "imagem/cinemateca-capitolio.jpg",
        location: "Centro Histórico",
        address: "Rua Demétrio Ribeiro, 1085",
        hours: "Terça a domingo, das 14h às 19h. Os horários das sessões variam conforme a programação.",
        price: "Consultar valores e programação."
    },
    {
        name: "Cais Embarcadero",
        category: "Destinos noturnos",
        description: "Complexo de lazer às margens do Guaíba, com espaços ao ar livre, restaurantes e uma vista bonita do pôr do sol. É uma opção para passear e aproveitar o início da noite.",
        image: "imagem/cais-embarcadero.webp",
        location: "Centro Histórico",
        address: "Avenida Mauá, 1050, Armazém A7",
        hours: "Terça a sexta, das 11h às 22h30. Sábados, domingos e feriados, das 10h às 22h30.",
        price: "Entrada gratuita; consumo nos estabelecimentos é pago."
    },
    {
        name: "Jardim Lutzenberger",
        category: "Destinos diurnos",
        description: "Jardim suspenso localizado na Casa de Cultura Mario Quintana, com diversas plantas e um ambiente tranquilo em meio ao Centro Histórico.",
        image: "imagem/jardim-lutzenberger.jpg",
        location: "Centro Histórico",
        address: "Rua dos Andradas, 728, 5º andar",
        hours: "Terça a sexta, das 9h às 18h30. Sábado e domingo, das 12h às 18h30.",
        price: "Consultar condições de acesso."
    },
    {
        name: "Chica Parrilla y Bar",
        category: "Destinos noturnos",
        description: "Restaurante inspirado na gastronomia uruguaia, conhecido pelo preparo de carnes na parrilla, cortes grelhados e acompanhamentos tradicionais. Uma opção para conhecer sabores da culinária do Uruguai em Porto Alegre.",
        image: "imagem/chica-parrilla.jpg",
        location: "Rio Branco",
        address: "Porto Alegre, RS",
        hours: "Consultar horários de funcionamento.",
        price: "Consumo pago; valores variam conforme os pratos escolhidos."
    },
    {
        name: "Doce Rabisco Ateliê",
        category: "Destinos diurnos",
        description: "Espaço criativo que combina cafeteria e oficinas artísticas. Oferece atividades como pintura em telas, taças, cerâmica fria e peças de gesso, além de oficinas de velas.",
        image: "imagem/doce-rabisco.jpg",
        location: "São João",
        address: "Rua General Couto de Magalhães, 475",
        hours: "Consultar horários e programação das oficinas.",
        price: "Atividades pagas; valores variam conforme a oficina."
    },
    {
        name: "Café e Galeria Devora",
        category: "Destinos diurnos",
        description: "Cafeteria e espaço artístico que reúne gastronomia, arte e atividades criativas. Sua programação inclui oficinas de crochê, aquarela e experiências relacionadas ao universo do café.",
        image: "imagem/devora.jpg",
        location: "Santana",
        address: "Rua Vicente da Fontoura, 1417",
        hours: "Segunda e quarta a sábado, das 12h às 21h. Domingo, das 12h às 20h.",
        price: "Consumo e oficinas pagos; valores variam conforme a atividade."
    }
];

const placesContainer = document.getElementById("placesContainer");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category");

let selectedCategory = "Todos";
let favorites = [];

function createCard(place, index) {
    const isFavorite = favorites.includes(index);

    return `
        <article class="place-card">
            <div class="place-image">
                <img src="${place.image}" alt="${place.name}"
                    onerror="this.style.display='none'">
            </div>

            <div class="place-info">
                <span class="place-category">${place.category}</span>
                <h3>${place.name}</h3>
                <p>${place.description}</p>
                <p>📍 ${place.location}</p>

                <div class="place-actions">
                    <button class="details-button"
                        onclick="showDetails(${index})">
                        Ver detalhes
                    </button>

                    <button class="favorite-button"
                        onclick="toggleFavorite(${index})">
                        ${isFavorite ? "♥" : "♡"}
                    </button>
                </div>
            </div>
        </article>
    `;
}

function renderPlaces() {
    if (!placesContainer || !searchInput) return;

    const search = searchInput.value.toLowerCase();

    const filteredPlaces = places.filter((place) => {
        const matchesSearch =
            place.name.toLowerCase().includes(search) ||
            place.category.toLowerCase().includes(search) ||
            place.location.toLowerCase().includes(search);

        const matchesCategory =
            selectedCategory === "Todos" ||
            place.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    placesContainer.innerHTML = "";

    if (filteredPlaces.length === 0) {
        placesContainer.innerHTML =
            '<p class="empty-message">Nenhum lugar encontrado.</p>';
        return;
    }

    filteredPlaces.forEach(place => {
        const index = places.indexOf(place);
        placesContainer.innerHTML += createCard(place, index);
    });
}

function toggleFavorite(index) {
    if (favorites.includes(index)) {
        favorites = favorites.filter(item => item !== index);
    } else {
        favorites.push(index);
    }

    renderPlaces();
    renderFavorites();
}

function renderFavorites() {
    const container = document.getElementById("favoritesContainer");

    if (!container) return;

    container.innerHTML = "";

    if (favorites.length === 0) {
        container.innerHTML =
            '<p class="empty-message">Você ainda não salvou nenhum lugar.</p>';
        return;
    }

    favorites.forEach(index => {
        container.innerHTML += createCard(places[index], index);
    });
}

function showDetails(index) {
    const place = places[index];

    alert(
        place.name + "\n\n" +
        place.description + "\n\n" +
        "Categoria: " + place.category + "\n" +
        "Localização: " + place.location + "\n" +
        "Endereço: " + place.address + "\n" +
        "Horário: " + place.hours + "\n" +
        "Preço: " + place.price
    );
}

if (searchInput) {
    searchInput.addEventListener("input", renderPlaces);
}

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        renderPlaces();
    });
});

const locationButton = document.getElementById("locationButton");
const locationMessage = document.getElementById("locationMessage");

if (locationButton && locationMessage) {
    locationButton.addEventListener("click", () => {
        if (!navigator.geolocation) {
            locationMessage.textContent =
                "Seu navegador não oferece suporte à localização.";
            return;
        }

        locationMessage.textContent = "Buscando sua localização...";

        navigator.geolocation.getCurrentPosition(
            position => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                locationMessage.textContent =
                    "Localização identificada! Latitude: " +
                    latitude.toFixed(3) +
                    " | Longitude: " +
                    longitude.toFixed(3);
            },
            () => {
                locationMessage.textContent =
                    "Não foi possível acessar sua localização.";
            }
        );
    });
}

renderPlaces();
renderFavorites();