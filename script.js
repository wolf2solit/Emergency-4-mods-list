const modsData = [
    {
        id: 1,
        title: "LA Mod 3.0",
        creator: "Hoppah",
        creatorLink: "https://www.emergency-forum.de",
        description: "Uno de los mods más populares para Emergency 4. Añade vehículos, misiones y funcionalidades basadas en servicios de emergencia de Los Ángeles.",
        videoId: "ryZqtl89goM",
        featured: true
    },
    {
        id: 2,
        title: "Berlin Mod",
        creator: "TGM",
        creatorLink: "https://www.emergency-forum.de",
        description: "Mod basado en los servicios de emergencia de Berlín. Incluye vehículos realistas, nuevas misiones y mejoras en la jugabilidad.",
        videoId: "-fk68WeUrNs",
        featured: true
    },
    {
        id: 3,
        title: "RTS Mod",
        creator: "RTS Team",
        creatorLink: "https://www.rts-mod.com",
        description: "Mod que transforma Emergency 4 en un juego de estrategia en tiempo real. Nueva interfaz, mecánicas y sistemas de gestión.",
        videoId: "kJQP7kiw5Fk",
        featured: true
    },
    {
        id: 4,
        title: "NYC Mod",
        creator: "NYC Team",
        creatorLink: "https://www.emergency-forum.de",
        description: "Recrea los servicios de emergencia de Nueva York con vehículos y situaciones realistas de la gran manzana.",
        videoId: "CduA0TULnow",
        featured: true
    },
    {
        id: 5,
        title: "Rescue Mod",
        creator: "Austrian Team",
        creatorLink: "https://www.emergency-forum.de",
        description: "Mod basado en los servicios de emergencia austriacos, con vehículos y equipamiento específico del país.",
        videoId: "dQw4w9WgXcQ",
        featured: true
    }

];

let currentPage = 'home';

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    loadMods();
    initEventListeners();
});

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const footerLinks = document.querySelectorAll('.footer-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            switchPage(page);
            
            navLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            if (page) {
                switchPage(page);
                
                navLinks.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('data-page') === page) {
                        item.classList.add('active');
                    }
                });
            }
        });
    });
}

function switchPage(page) {
    currentPage = page;
    
    document.getElementById('mods-container').classList.add('hidden');
    document.getElementById('tutorials-section').classList.add('hidden');
    document.getElementById('community-section').classList.add('hidden');
    
    switch(page) {
        case 'home':
        case 'mods':
        case 'recent':
            document.getElementById('mods-container').classList.remove('hidden');
            filterMods(page);
            break;
        case 'tutorials':
            document.getElementById('tutorials-section').classList.remove('hidden');
            break;
        case 'community':
            document.getElementById('community-section').classList.remove('hidden');
            break;
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterMods(page) {
    const container = document.getElementById('mods-container');
    container.innerHTML = '';
    
    let filteredMods = [];
    
    if (page === 'mods' || page === 'home') {

        filteredMods = modsData.filter(mod => mod.featured);
    } else if (page === 'recent') {

        filteredMods = modsData;
    }
    

    filteredMods.forEach(mod => {
        createModCard(mod, container);
    });
}


function loadMods() {
    const container = document.getElementById('mods-container');
    container.innerHTML = '';
    

    const featuredMods = modsData.filter(mod => mod.featured);
    

    featuredMods.forEach(mod => {
        createModCard(mod, container);
    });
}


function createModCard(mod, container) {
    const template = document.getElementById('mod-template');
    const clone = template.content.cloneNode(true);
    

    const card = clone.querySelector('.mod-card');
    card.setAttribute('data-id', mod.id);
    

    card.querySelector('.mod-title').textContent = mod.title;
    card.querySelector('.creator-name').textContent = mod.creator;
    

    card.querySelector('.mod-description').textContent = mod.description;
    
    const videoContainer = card.querySelector('.video-container');
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${mod.videoId}?rel=0&modestbranding=1`;
    iframe.title = `Video demostrativo ${mod.title}`;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    videoContainer.appendChild(iframe);
    

    const creatorLink = card.querySelector('.creator-link');
    creatorLink.href = mod.creatorLink;
    
    const detailsLink = card.querySelector('.details-link');
    detailsLink.addEventListener('click', function(e) {
        e.preventDefault();
        showModDetails(mod);
    });
    

    card.classList.add('fade-in');
    

    container.appendChild(clone);
}


function showModDetails(mod) {
    const modalHtml = `
        <div class="modal-overlay" id="mod-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${mod.title}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <p><strong>Creador:</strong> ${mod.creator}</p>
                    <p><strong>Descripción:</strong> ${mod.description}</p>
                    <div class="video-container" style="margin: 1rem 0;">
                        <iframe src="https://www.youtube.com/embed/${mod.videoId}" title="Video demostrativo" allowfullscreen></iframe>
                    </div>
                    <p>Para descargar este mod, visita la página oficial del creador:</p>
                    <a href="${mod.creatorLink}" target="_blank" class="btn btn-primary">
                        <i class="fas fa-external-link-alt"></i> Visitar Página para descargar
                    </a>
                </div>
            </div>
        </div>
    `;
    
    const modalDiv = document.createElement('div');
    modalDiv.innerHTML = modalHtml;
    document.body.appendChild(modalDiv);
    
    const modalStyles = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            background: #1e293b;
            border-radius: 10px;
            width: 90%;
            max-width: 700px;
            max-height: 90vh;
            overflow-y: auto;
            border: 1px solid #475569;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid #475569;
            background: rgba(15, 23, 42, 0.7);
        }
        
        .modal-header h3 {
            color: #93c5fd;
            font-size: 1.5rem;
        }
        
        .modal-close {
            background: none;
            border: none;
            color: #cbd5e1;
            font-size: 2rem;
            cursor: pointer;
            line-height: 1;
            transition: color 0.3s ease;
        }
        
        .modal-close:hover {
            color: #f87171;
        }
        
        .modal-body {
            padding: 1.5rem;
        }
        
        @media (max-width: 768px) {
            .modal-content {
                width: 95%;
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = modalStyles;
    document.head.appendChild(styleSheet);
    

    const modal = document.getElementById('mod-modal');
    const closeBtn = modal.querySelector('.modal-close');
    
    closeBtn.addEventListener('click', function() {
        document.body.removeChild(modalDiv);
        document.head.removeChild(styleSheet);
    });
    

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modalDiv);
            document.head.removeChild(styleSheet);
        }
    });
}


function initEventListeners() {
    

    document.querySelectorAll('.footer-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            const page = this.getAttribute('data-page');
            if (page === 'contact') {
                e.preventDefault();
                alert('Para contacto, puedes enviar un correo a: contacto@emergency4mods.com\n\n(Esta es una dirección de ejemplo)');
            }
        });
    });
}


function loadMoreMods() {

    console.log('Cargando más mods...');
}


if (typeof module !== 'undefined' && module.exports) {
    module.exports = { modsData, loadMods, createModCard };
}

let currentSearch = '';
let currentLetter = 'all';
let filteredMods = [];

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initFilters();
    loadMods();
    initEventListeners();
});

// Inicializar sistema de filtros
function initFilters() {
    // Generar botones de letras
    generateLetterButtons();
    
    // Configurar barra de búsqueda
    const searchInput = document.getElementById('search-input');
    const clearSearchBtn = document.getElementById('clear-search');
    
    // Búsqueda en tiempo real
    searchInput.addEventListener('input', function() {
        currentSearch = this.value.toLowerCase().trim();
        
        // Mostrar/ocultar botón de limpiar
        if (currentSearch.length > 0) {
            clearSearchBtn.classList.add('show');
        } else {
            clearSearchBtn.classList.remove('show');
            currentSearch = '';
        }
        
        filterModsBySearchAndLetter();
    });
    
    // Botón para limpiar búsqueda
    clearSearchBtn.addEventListener('click', function() {
        searchInput.value = '';
        currentSearch = '';
        this.classList.remove('show');
        filterModsBySearchAndLetter();
        searchInput.focus();
    });
    
    // Botón para restablecer filtros
    const resetBtn = document.getElementById('reset-filters');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            resetFilters();
        });
    }
    
    // Presionar Enter para buscar
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            filterModsBySearchAndLetter();
        }
    });
}

// Generar botones de letras del alfabeto
function generateLetterButtons() {
    const letterContainer = document.querySelector('.letter-buttons');
    
    // Crear letras A-Z
    for (let i = 65; i <= 90; i++) {
        const letter = String.fromCharCode(i);
        const button = document.createElement('button');
        button.className = 'letter-btn';
        button.textContent = letter;
        button.setAttribute('data-letter', letter);
        
        button.addEventListener('click', function() {
            // Actualizar letra activa
            document.querySelectorAll('.letter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
            
            currentLetter = this.getAttribute('data-letter');
            filterModsBySearchAndLetter();
        });
        
        letterContainer.appendChild(button);
    }
    
    // Configurar botón "Todos"
    const allButton = document.querySelector('.letter-btn[data-letter="all"]');
    allButton.addEventListener('click', function() {
        document.querySelectorAll('.letter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        this.classList.add('active');
        
        currentLetter = 'all';
        filterModsBySearchAndLetter();
    });
    
    // Configurar botón "#" para números/símbolos
    const symbolButton = document.querySelector('.letter-btn[data-letter="#"]');
    symbolButton.addEventListener('click', function() {
        document.querySelectorAll('.letter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        this.classList.add('active');
        
        currentLetter = '#';
        filterModsBySearchAndLetter();
    });
}

// Filtrar mods por búsqueda y letra
function filterModsBySearchAndLetter() {
    const container = document.getElementById('mods-container');
    const noResults = document.getElementById('no-results');
    const resultsCount = document.getElementById('results-count');
    
    // Obtener todos los mods visibles según la página actual
    let visibleMods = [];
    
    if (currentPage === 'mods' || currentPage === 'home') {
        visibleMods = modsData.filter(mod => mod.featured);
    } else if (currentPage === 'recent') {
        visibleMods = [...modsData];
    }
    
    // Aplicar filtros
    filteredMods = visibleMods.filter(mod => {
        // Filtrar por búsqueda
        const searchMatch = currentSearch === '' || 
            mod.title.toLowerCase().includes(currentSearch) ||
            mod.creator.toLowerCase().includes(currentSearch) ||
            mod.description.toLowerCase().includes(currentSearch);
        
        // Filtrar por letra
        let letterMatch = true;
        if (currentLetter !== 'all') {
            if (currentLetter === '#') {
                // Para números/símbolos: mods que no empiezan con letra
                const firstChar = mod.title.charAt(0).toUpperCase();
                letterMatch = !(/[A-Z]/.test(firstChar));
            } else {
                letterMatch = mod.title.charAt(0).toUpperCase() === currentLetter;
            }
        }
        
        return searchMatch && letterMatch;
    });
    
    // Limpiar contenedor
    container.innerHTML = '';
    
    // Mostrar resultados
    if (filteredMods.length === 0) {
        container.classList.add('hidden');
        noResults.classList.remove('hidden');
    } else {
        container.classList.remove('hidden');
        noResults.classList.add('hidden');
        
        // Crear tarjetas para los mods filtrados
        filteredMods.forEach(mod => {
            createModCard(mod, container);
        });
    }
    
    // Actualizar contador
    resultsCount.textContent = filteredMods.length;
    
    // Scroll suave hacia los resultados
    if (currentSearch.length > 0 || currentLetter !== 'all') {
        setTimeout(() => {
            container.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);
    }
}

// Restablecer todos los filtros
function resetFilters() {
    // Limpiar búsqueda
    const searchInput = document.getElementById('search-input');
    searchInput.value = '';
    currentSearch = '';
    
    // Ocultar botón de limpiar
    const clearSearchBtn = document.getElementById('clear-search');
    clearSearchBtn.classList.remove('show');
    
    // Restablecer letra a "Todos"
    document.querySelectorAll('.letter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    const allButton = document.querySelector('.letter-btn[data-letter="all"]');
    allButton.classList.add('active');
    currentLetter = 'all';
    
    // Aplicar filtros
    filterModsBySearchAndLetter();
}

// Actualizar la función switchPage para incluir filtros
function switchPage(page) {
    currentPage = page;
    
    // Ocultar todas las secciones
    document.getElementById('mods-container').classList.add('hidden');
    document.getElementById('tutorials-section').classList.add('hidden');
    document.getElementById('community-section').classList.add('hidden');
    document.getElementById('no-results').classList.add('hidden');
    
    // Mostrar la sección correspondiente
    switch(page) {
        case 'home':
        case 'mods':
        case 'recent':
            document.getElementById('mods-container').classList.remove('hidden');
            resetFilters(); // Resetear filtros al cambiar de página
            break;
        case 'tutorials':
            document.getElementById('tutorials-section').classList.remove('hidden');
            break;
        case 'community':
            document.getElementById('community-section').classList.remove('hidden');
            break;
    }
    
    // Scroll suave hacia arriba
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Actualizar la función loadMods para usar el sistema de filtros
function loadMods() {
    resetFilters();
}

// Inicializar otros event listeners
function initEventListeners() {
    // ... (código anterior se mantiene igual)
    
    // Tecla Escape para limpiar búsqueda
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const searchInput = document.getElementById('search-input');
            if (document.activeElement === searchInput) {
                searchInput.value = '';
                currentSearch = '';
                document.getElementById('clear-search').classList.remove('show');
                filterModsBySearchAndLetter();
            }
        }
    });
    
    // Mostrar letras disponibles dinámicamente
    updateAvailableLetters();
}

// Mostrar solo letras que tienen mods disponibles
function updateAvailableLetters() {
    const letters = document.querySelectorAll('.letter-btn:not([data-letter="all"]):not([data-letter="#"])');
    
    // Obtener letras de inicio de los mods
    const availableLetters = new Set();
    const visibleMods = currentPage === 'recent' ? modsData : modsData.filter(mod => mod.featured);
    
    visibleMods.forEach(mod => {
        const firstLetter = mod.title.charAt(0).toUpperCase();
        if (/[A-Z]/.test(firstLetter)) {
            availableLetters.add(firstLetter);
        }
    });
    
    // Actualizar estado de botones de letras
    letters.forEach(button => {
        const letter = button.getAttribute('data-letter');
        if (availableLetters.has(letter)) {
            button.classList.remove('disabled');
            button.style.opacity = '1';
            button.title = `${letter} (${countModsByLetter(letter)})`;
        } else {
            button.classList.add('disabled');
            button.style.opacity = '0.4';
            button.title = `No hay mods que comiencen con ${letter}`;
        }
    });
    
    // Actualizar contador para "#"
    const symbolButton = document.querySelector('.letter-btn[data-letter="#"]');
    const symbolCount = countModsByLetter('#');
    symbolButton.title = `Mods que no comienzan con letra (${symbolCount})`;
    
    if (symbolCount === 0) {
        symbolButton.classList.add('disabled');
        symbolButton.style.opacity = '0.4';
    } else {
        symbolButton.classList.remove('disabled');
        symbolButton.style.opacity = '1';
    }
}

// Contar mods por letra inicial
function countModsByLetter(letter) {
    const visibleMods = currentPage === 'recent' ? modsData : modsData.filter(mod => mod.featured);
    
    if (letter === '#') {
        return visibleMods.filter(mod => !/[A-Z]/i.test(mod.title.charAt(0))).length;
    } else {
        return visibleMods.filter(mod => mod.title.charAt(0).toUpperCase() === letter).length;
    }
}

// Actualizar la función filterMods para que use el sistema de filtros
function filterMods(page) {
    currentPage = page;
    updateAvailableLetters();
    filterModsBySearchAndLetter();
}

// Exportar funciones si es necesario
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        modsData, 
        loadMods, 
        createModCard, 
        filterModsBySearchAndLetter,
        resetFilters 
    };
}