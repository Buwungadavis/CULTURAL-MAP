// Language Manager
class LanguageManager {
    constructor(app) {
        this.app = app;
        this.currentLang = 'en';
        this.translations = {
            en: {
                appTitle: "Explore Uganda's Central Region Tourism Sites",
                searchPlaceholder: "Search for heritage sites by name...",
                searchButton: "Search",
                clearButton: "Clear",
                searchHelp: "Search by site name, category, or description",
                categoriesTitle: "Categories",
                allSites: "All Sites",
                historical: "Historical",
                cultural: "Cultural",
                natural: "Natural",
                actionsTitle: "Actions",
                myLocation: "My Location",
                favorites: "Favorites",
                planTour: "Plan Tour",
                resetMap: "Reset Map",
                navigation: "Navigation",
                destination: "Destination",
                distance: "Distance",
                estimatedTime: "Estimated Time",
                startNavigation: "Start Navigation",
                cancel: "Cancel",
                myFavorites: "My Favorites",
                noFavorites: "No favorite sites yet",
                favoritesHelp: "Click the heart icon on any site to add it to favorites",
                multiStopTour: "Multi-Stop Tour",
                addStop: "Add Stop",
                planRoute: "Plan Route",
                clearTour: "Clear Tour",
                tourSummary: "Tour Summary",
                performance: "Performance",
                markers: "Markers",
                memory: "Memory",
                loadTime: "Load Time",
                kilometers: "kilometers",
                minutes: "minutes",
                totalDistance: "Total Distance",
                numberOfStops: "Number of Stops",
                locating: "Locating...",
                locationFound: "Location found successfully!",
                locationError: "Unable to retrieve your location.",
                locationPermission: "Please allow location access in your browser settings.",
                locationUnavailable: "Location information is currently unavailable.",
                locationTimeout: "Location request timed out. Please try again.",
                routeError: "Unable to calculate route. Please try again.",
                enableLocation: "Please enable your location first.",
                addStopsError: "Please add at least 2 stops to your tour.",
                tourCalculated: "Tour route calculated successfully!",
                tourError: "Unable to calculate tour route. Please try again.",
                geolocationError: "Geolocation is not supported by your browser.",
                addedToTour: "Added to tour!",
                tourUpdated: "Tour updated!",
                stopRemoved: "Stop removed from tour",
                tourCleared: "Tour cleared",
                mapReset: "Map reset to default view",
                noResults: "No sites found for",
                tryDifferent: "Try searching with different terms or browse by category.",
                youAreHere: "You are here!",
                accuracy: "Accuracy"
            },
            sw: {
                appTitle: "Gundua Mkoa wa Kati wa Uganda",
                searchPlaceholder: "Tafuta maeneo ya urithi kwa jina...",
                searchButton: "Tafuta",
                clearButton: "Futa",
                searchHelp: "Tafuta kwa jina la tovuti, kategoria, au maelezo",
                categoriesTitle: "Kategoria",
                allSites: "Maeneo Yote",
                historical: "Kihistoria",
                cultural: "Kitamaduni",
                natural: "Asilia",
                actionsTitle: "Vitendo",
                myLocation: "Eneo Langu",
                favorites: "Vipendwa",
                planTour: "Panga Ziara",
                resetMap: "Weka Upya Ramani",
                navigation: "Uelekezaji",
                destination: "Lengwa",
                distance: "Umbali",
                estimatedTime: "Muda Unakadiriwa",
                startNavigation: "Anza Uelekezaji",
                cancel: "Ghairi",
                myFavorites: "Vipendwa Vyangu",
                noFavorites: "Hakuna maeneo yaliyopendwa bado",
                favoritesHelp: "Bonyeza ikoni ya moyo kwenye tovuti yoyote kuiongeza kwa vipendwa",
                multiStopTour: "Ziara ya Maeneo Mengi",
                addStop: "Ongeza Kituo",
                planRoute: "Panga Njia",
                clearTour: "Futa Ziara",
                tourSummary: "Muhtasari wa Ziara",
                performance: "Utendaji",
                markers: "Alama",
                memory: "Kumbukumbu",
                loadTime: "Muda wa Kupakia",
                kilometers: "kilomita",
                minutes: "dakika",
                totalDistance: "Umbali Jumla",
                numberOfStops: "Idadi ya Vituo",
                locating: "Inatafuta...",
                locationFound: "Eneo limepatikana kikamilifu!",
                locationError: "Haiwezekani kupata eneo lako.",
                locationPermission: "Tafadhali ruhusu upatikanaji wa eneo katika mipangilio ya kivinjari chako.",
                locationUnavailable: "Taarifa za eneo hazipatikani kwa sasa.",
                locationTimeout: "Ombi la eneo limewakatwa muda. Tafadhali jaribu tena.",
                routeError: "Haiwezekani kuhesabu njia. Tafadhali jaribu tena.",
                enableLocation: "Tafadhali wezesha eneo lako kwanza.",
                addStopsError: "Tafadhali ongeza angalau vituo 2 kwenye ziara yako.",
                tourCalculated: "Njia ya ziara imehesabiwa kikamilifu!",
                tourError: "Haiwezekani kuhesabu njia ya ziara. Tafadhali jaribu tena.",
                geolocationError: "Eneo haitumiki na kivinjari chako.",
                addedToTour: "Imeongezwa kwenye ziara!",
                tourUpdated: "Ziara imesasishwa!",
                stopRemoved: "Kituo kimeondolewa kwenye ziara",
                tourCleared: "Ziara imefutwa",
                mapReset: "Ramani imewekwa upya kwenye mtazamo chaguomsingi",
                noResults: "Hakuna maeneo yaliyopatikana kwa",
                tryDifferent: "Jaribu kutafuta kwa maneno tofauti au vinjari kwa kategoria.",
                youAreHere: "Uko hapa!",
                accuracy: "Usahihi"
            },
            fr: {
                appTitle: "Explorez la Région Centrale de l'Ouganda",
                searchPlaceholder: "Rechercher des sites patrimoniaux par nom...",
                searchButton: "Rechercher",
                clearButton: "Effacer",
                searchHelp: "Rechercher par nom de site, catégorie ou description",
                categoriesTitle: "Catégories",
                allSites: "Tous les Sites",
                historical: "Historique",
                cultural: "Culturel",
                natural: "Naturel",
                actionsTitle: "Actions",
                myLocation: "Ma Position",
                favorites: "Favoris",
                planTour: "Planifier une Visite",
                resetMap: "Réinitialiser la Carte",
                navigation: "Navigation",
                destination: "Destination",
                distance: "Distance",
                estimatedTime: "Temps Estimé",
                startNavigation: "Commencer la Navigation",
                cancel: "Annuler",
                myFavorites: "Mes Favoris",
                noFavorites: "Aucun site favori pour le moment",
                favoritesHelp: "Cliquez sur l'icône cœur sur n'importe quel site pour l'ajouter aux favoris",
                multiStopTour: "Visite à Plusieurs Arrêts",
                addStop: "Ajouter un Arrêt",
                planRoute: "Planifier l'Itinéraire",
                clearTour: "Effacer la Visite",
                tourSummary: "Résumé de la Visite",
                performance: "Performance",
                markers: "Marqueurs",
                memory: "Mémoire",
                loadTime: "Temps de Chargement",
                kilometers: "kilomètres",
                minutes: "minutes",
                totalDistance: "Distance Totale",
                numberOfStops: "Nombre d'Arrêts",
                locating: "Localisation...",
                locationFound: "Localisation trouvée avec succès!",
                locationError: "Impossible de récupérer votre position.",
                locationPermission: "Veuillez autoriser l'accès à la position dans les paramètres de votre navigateur.",
                locationUnavailable: "Les informations de localisation sont actuellement indisponibles.",
                locationTimeout: "La demande de localisation a expiré. Veuillez réessayer.",
                routeError: "Impossible de calculer l'itinéraire. Veuillez réessayer.",
                enableLocation: "Veuillez d'abord activer votre localisation.",
                addStopsError: "Veuillez ajouter au moins 2 arrêts à votre visite.",
                tourCalculated: "Itinéraire de visite calculé avec succès!",
                tourError: "Impossible de calculer l'itinéraire de visite. Veuillez réessayer.",
                geolocationError: "La géolocalisation n'est pas prise en charge par votre navigateur.",
                addedToTour: "Ajouté à la visite!",
                tourUpdated: "Visite mise à jour!",
                stopRemoved: "Arrêt retiré de la visite",
                tourCleared: "Visite effacée",
                mapReset: "Carte réinitialisée à la vue par défaut",
                noResults: "Aucun site trouvé pour",
                tryDifferent: "Essayez de rechercher avec des termes différents ou parcourez par catégorie.",
                youAreHere: "Vous êtes ici!",
                accuracy: "Précision"
            }
        };
        this.init();
    }

    init() {
        const savedLang = localStorage.getItem('ugandaTourism_language') || 'en';
        this.setLanguage(savedLang);
        
        document.getElementById('language-select').addEventListener('change', (e) => {
            this.setLanguage(e.target.value);
        });
    }

    setLanguage(lang) {
        if (!this.translations[lang]) return;
        
        this.currentLang = lang;
        localStorage.setItem('ugandaTourism_language', lang);
        document.getElementById('language-select').value = lang;
        
        this.updatePageText();
    }

    updatePageText() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (this.translations[this.currentLang][key]) {
                element.textContent = this.translations[this.currentLang][key];
            }
        });

        // Update placeholder texts
        const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
        placeholderElements.forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (this.translations[this.currentLang][key]) {
                element.placeholder = this.translations[this.currentLang][key];
            }
        });
    }

    translate(key) {
        return this.translations[this.currentLang][key] || key;
    }
}

// Theme Manager
class ThemeManager {
    constructor() {
        this.currentTheme = 'light';
        this.init();
    }

    init() {
        const savedTheme = localStorage.getItem('ugandaTourism_theme') || 'light';
        this.setTheme(savedTheme);
        
        document.getElementById('theme-toggle').addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    setTheme(theme) {
        this.currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('ugandaTourism_theme', theme);
        
        this.updateThemeButton();
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    updateThemeButton() {
        const button = document.getElementById('theme-toggle');
        const icon = button.querySelector('i');
        const text = button.querySelector('.theme-text');
        
        if (this.currentTheme === 'dark') {
            icon.className = 'fas fa-sun';
            text.textContent = 'Light Mode';
        } else {
            icon.className = 'fas fa-moon';
            text.textContent = 'Dark Mode';
        }
    }
}

// Enhanced Search Functionality
class SearchManager {
    constructor(app) {
        this.app = app;
        this.searchInput = document.getElementById('search-input');
        this.suggestionsContainer = document.getElementById('search-suggestions');
        this.initSearch();
    }

    initSearch() {
        // Debounced search input
        this.searchInput.addEventListener('input', this.debounce(() => {
            this.handleSearchInput();
        }, 300));

        // Search button - FIXED: Now properly triggers search
        document.getElementById('search-btn').addEventListener('click', () => {
            this.performSearch(this.searchInput.value.trim());
            this.hideSuggestions();
        });

        // Enter key search
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSearch(this.searchInput.value.trim());
                this.hideSuggestions();
            }
        });

        // Click outside to hide suggestions
        document.addEventListener('click', (e) => {
            if (!this.searchInput.contains(e.target) && !this.suggestionsContainer.contains(e.target)) {
                this.hideSuggestions();
            }
        });
    }

    handleSearchInput() {
        const query = this.searchInput.value.trim();
        
        if (query.length === 0) {
            this.hideSuggestions();
            this.app.clearSearchHighlights();
            this.app.hideNavigationPanel();
            return;
        }

        const suggestions = this.getSearchSuggestions(query);
        this.showSuggestions(suggestions);
    }

    getSearchSuggestions(query) {
        const normalizedQuery = query.toLowerCase();
        const suggestions = [];

        // Get currently visible sites based on active filter
        const visibleSites = this.getVisibleSites();
        
        visibleSites.forEach(site => {
            const nameMatch = site.name.toLowerCase().includes(normalizedQuery);
            const categoryMatch = site.category.toLowerCase().includes(normalizedQuery);
            const descriptionMatch = site.description.toLowerCase().includes(normalizedQuery);

            if (nameMatch || categoryMatch || descriptionMatch) {
                suggestions.push(site);
            }
        });

        // Sort by relevance (name matches first)
        suggestions.sort((a, b) => {
            const aNameMatch = a.name.toLowerCase().includes(normalizedQuery);
            const bNameMatch = b.name.toLowerCase().includes(normalizedQuery);
            
            if (aNameMatch && !bNameMatch) return -1;
            if (!aNameMatch && bNameMatch) return 1;
            return a.name.localeCompare(b.name);
        });

        return suggestions.slice(0, 5); // Limit to 5 suggestions
    }

    // NEW METHOD: Get sites that are currently visible based on active filter
    getVisibleSites() {
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        
        if (activeFilter === 'all') {
            return this.app.sites;
        } else {
            return this.app.sites.filter(site => site.category === activeFilter);
        }
    }

    showSuggestions(suggestions) {
        if (suggestions.length === 0) {
            this.hideSuggestions();
            return;
        }

        this.suggestionsContainer.innerHTML = suggestions.map(site => `
            <div class="suggestion-item" onclick="app.searchManager.selectSuggestion('${site.id}')">
                <div class="suggestion-name">${site.name}</div>
                <div class="suggestion-category">${site.category}</div>
            </div>
        `).join('');

        this.suggestionsContainer.style.display = 'block';
    }

    hideSuggestions() {
        this.suggestionsContainer.style.display = 'none';
    }

    selectSuggestion(siteId) {
        const site = this.app.sites.find(s => s.id === siteId);
        if (site) {
            this.searchInput.value = site.name;
            this.performSearch(site.name);
            this.hideSuggestions();
        }
    }

    performSearch(query) {
        if (!query) {
            this.app.clearSearchHighlights();
            this.app.hideNavigationPanel();
            return;
        }

        const normalizedQuery = query.toLowerCase();
        
        // Get currently visible sites based on active filter
        const visibleSites = this.getVisibleSites();
        
        // Search only within visible sites
        const results = visibleSites.filter(site => {
            return site.name.toLowerCase().includes(normalizedQuery) ||
                   site.category.toLowerCase().includes(normalizedQuery) ||
                   site.description.toLowerCase().includes(normalizedQuery);
        });

        this.app.displaySearchResults(results, query);
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Main Application
class UgandaTourismApp {
    constructor() {
        this.map = null;
        this.sites = [];
        this.markers = new Map();
        this.routingControl = null;
        this.tourRoutingControl = null;
        this.currentLocationMarker = null;
        this.userLocation = null;
        this.selectedDestination = null;
        this.performance = new PerformanceMonitor();
        this.state = new AppState();
        this.languageManager = new LanguageManager(this);
        this.themeManager = new ThemeManager();
        this.searchManager = new SearchManager(this);
        this.currentFilter = 'all'; // Track current filter
        
        this.init();
    }

    async init() {
        await this.loadSitesData();
        this.initMap();
        this.initEventListeners();
        this.renderFavorites();
        this.updatePerformanceStats();
        console.log('Application initialized with', this.sites.length, 'sites');
    }

    async loadSitesData() {
        try {
            const response = await fetch('data/sites.json');
            if (!response.ok) {
                throw new Error('Failed to load sites.json');
            }
            const data = await response.json();
            this.sites = data.sites;
            console.log(`✅ Loaded ${this.sites.length} heritage sites from JSON file`);
        } catch (error) {
            console.error('❌ Failed to load sites data from JSON, using fallback data:', error);
            this.sites = this.getFallbackSites();
            console.log(`✅ Loaded ${this.sites.length} heritage sites from fallback data`);
        }
    }

    getFallbackSites() {
        // COMPLETE LIST OF ALL 22 SITES - NO LONGER JUST KASUBI
        return [
            // Historical Sites (7)
            {
                id: 'kasubi-tombs',
                name: "Kasubi Tombs",
                coords: [0.3321, 32.5529],
                category: "historical",
                description: "The burial grounds for the Kabakas of Buganda, a UNESCO World Heritage Site and important cultural symbol."
            },
            {
                id: 'lubiri-palace',
                name: "Lubiri Palace (Mengo Palace)",
                coords: [0.3036, 32.5639],
                category: "historical",
                description: "Official palace of the Kabaka of Buganda, featuring historical significance and traditional architecture."
            },
            {
                id: 'bulange',
                name: "Bulange (Buganda Parliament)",
                coords: [0.3092, 32.5664],
                category: "historical",
                description: "The administrative headquarters of the Buganda Kingdom, showcasing magnificent traditional architecture."
            },
            {
                id: 'wamala-tombs',
                name: "Wamala Tombs",
                coords: [0.4289, 32.4667],
                category: "historical",
                description: "Burial site of Kabaka Suuna II, known for its historical significance and traditional Buganda architecture."
            },
            {
                id: 'naggalabi-buddo',
                name: "Naggalabi Buddo Coronation Site",
                coords: [0.2833, 32.5167],
                category: "historical",
                description: "Traditional coronation site for Buganda kings, rich in cultural rituals and history."
            },
            {
                id: 'uganda-martyrs',
                name: "Uganda Martyrs Shrine Namugongo",
                coords: [0.3765, 32.6358],
                category: "historical",
                description: "Commemorates the 45 Christian martyrs executed between 1885-1887 for their faith."
            },
            {
                id: 'independence-monument',
                name: "Independence Monument",
                coords: [0.3167, 32.5833],
                category: "historical",
                description: "Iconic monument celebrating Uganda's independence from British colonial rule in 1962."
            },

            // Cultural Sites (8)
            {
                id: 'uganda-museum',
                name: "Uganda Museum",
                coords: [0.3276, 32.5836],
                category: "cultural",
                description: "The oldest museum in East Africa, showcasing Uganda's cultural heritage and historical artifacts."
            },
            {
                id: 'ndere-center',
                name: "Ndere Cultural Center",
                coords: [0.3187, 32.5861],
                category: "cultural",
                description: "Showcases traditional music, dance, and cultural performances from all over Uganda."
            },
            {
                id: 'bahai-temple',
                name: "Bahai Temple",
                coords: [0.3614, 32.6089],
                category: "cultural",
                description: "The only Bahai temple in Africa, known for its beautiful architecture and peaceful gardens."
            },
            {
                id: 'national-mosque',
                name: "Uganda National Mosque (Gaddafi Mosque)",
                coords: [0.3153, 32.5653],
                category: "cultural",
                description: "Largest mosque in East Africa with stunning architecture and panoramic views of Kampala."
            },
            {
                id: 'rubaga-cathedral',
                name: "St. Mary's Cathedral Rubaga",
                coords: [0.2936, 32.5508],
                category: "cultural",
                description: "Historic Catholic cathedral and the seat of the Archbishop of Kampala."
            },
            {
                id: 'cultural-centre',
                name: "Uganda National Cultural Centre",
                coords: [0.3189, 32.5803],
                category: "cultural",
                description: "Premier venue for performing arts, theater, and cultural exhibitions in Uganda."
            },
            {
                id: 'nommo-gallery',
                name: "Nommo Gallery",
                coords: [0.3208, 32.5822],
                category: "cultural",
                description: "National art gallery showcasing contemporary and traditional Ugandan artwork."
            },
            {
                id: 'namirembe-cathedral',
                name: "Namirembe Cathedral (St. Paul's Cathedral)",
                coords: [0.3092, 32.5564],
                category: "cultural",
                description: "Oldest Anglican cathedral in Uganda, built in 1903 with significant historical importance."
            },

            // Natural Sites (7)
            {
                id: 'lake-mburo',
                name: "Lake Mburo National Park",
                coords: [-0.6406, 30.9852],
                category: "natural",
                description: "A compact safari park with zebras, impalas, hippos, and diverse bird life."
            },
            {
                id: 'entebbe-gardens',
                name: "Entebbe Botanical Gardens",
                coords: [0.0500, 32.4639],
                category: "natural",
                description: "Beautiful gardens with diverse plant species, bird watching, and scenic lake views."
            },
            {
                id: 'mabira-forest',
                name: "Mabira Forest Reserve",
                coords: [0.4167, 33.0167],
                category: "natural",
                description: "Large tropical rainforest with hiking trails, bird watching, and zip-lining adventures."
            },
            {
                id: 'ssezibwa-falls',
                name: "Ssezibwa Falls",
                coords: [0.4500, 32.9167],
                category: "natural",
                description: "Cultural and natural heritage site with beautiful waterfalls and cultural significance."
            },
            {
                id: 'mpanga-forest',
                name: "Mpanga Forest Reserve",
                coords: [0.2333, 32.3333],
                category: "natural",
                description: "Tropical forest with nature trails, primate watching, and diverse bird species."
            },
            {
                id: 'ziwa-rhino',
                name: "Ziwa Rhino Sanctuary",
                coords: [1.8833, 32.2333],
                category: "natural",
                description: "Only place in Uganda to see wild rhinos, with guided tracking tours available."
            },
            {
                id: 'lutembe-bay',
                name: "Lutembe Bay Wetland",
                coords: [0.0833, 32.5333],
                category: "natural",
                description: "Important bird area and Ramsar site with migratory bird populations and lake views."
            }
        ];
    }

    initMap() {
        this.map = L.map('map').setView([0.3476, 32.5825], 9);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(this.map);

        this.addMarkersToMap();
    }

    addMarkersToMap() {
        // Clear any existing markers first
        this.markers.clear();
        
        this.sites.forEach(site => {
            const markerColor = this.getCategoryColor(site.category);
            
            const customIcon = L.divIcon({
                className: 'custom-marker',
                html: `<div style="background-color: ${markerColor}; width: 14px; height: 14px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>`,
                iconSize: [20, 20],
                iconAnchor: [10, 10]
            });

            const popupContent = this.createPopupContent(site);
            
            const marker = L.marker(site.coords, { icon: customIcon })
                .bindPopup(popupContent)
                .addTo(this.map);

            marker.siteData = site;
            this.markers.set(site.id, marker);
        });

        this.performance.updateMarkerCount(this.sites.length);
        console.log(`✅ Added ${this.sites.length} markers to the map`);
    }

    getCategoryColor(category) {
        const colors = {
            historical: '#e74c3c', // Red
            cultural: '#9b59b6',   // Purple
            natural: '#27ae60'     // Green
        };
        return colors[category] || '#3498db'; // Blue default
    }

    createPopupContent(site) {
        const isFavorited = this.state.isFavorite(site.id);
        const markerColor = this.getCategoryColor(site.category);
        
        return `
            <div class="popup-content">
                <div class="popup-header">
                    <h4 class="popup-title">${site.name}</h4>
                    <button class="favorite-toggle ${isFavorited ? 'favorited' : ''}" 
                            onclick="app.toggleFavorite('${site.id}')">
                        <i class="${isFavorited ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
                <span class="category-badge" style="background: ${markerColor}">${site.category}</span>
                <p style="margin: 10px 0; font-size: 0.9em; line-height: 1.4; color: #555;">${site.description}</p>
                <div class="popup-actions">
                    <button class="popup-btn primary" onclick="app.startNavigationToSite('${site.id}')">
                        <i class="fas fa-route"></i> Navigate
                    </button>
                    <button class="popup-btn secondary" onclick="app.addToTour('${site.id}')">
                        <i class="fas fa-plus"></i> Add to Tour
                    </button>
                </div>
            </div>
        `;
    }

    // Enhanced Search Results Display
    displaySearchResults(results, searchTerm) {
        this.clearSearchHighlights();
        this.hideNavigationPanel();

        if (results.length === 0) {
            this.showNoResultsMessage(searchTerm);
            return;
        }

        // Remove any existing no results message
        this.hideNoResultsMessage();

        const bounds = L.latLngBounds([]);
        
        results.forEach(site => {
            const marker = this.markers.get(site.id);
            if (marker) {
                // Add highlight effect
                marker.getElement().classList.add('search-highlight');
                bounds.extend(marker.getLatLng());
            }
        });

        // Auto-select first result for navigation
        if (results.length === 1) {
            const firstResult = results[0];
            const marker = this.markers.get(firstResult.id);
            if (marker) {
                marker.openPopup();
                this.selectedDestination = firstResult;
                this.showNavigationPanel();
                this.updateNavigationInfo(firstResult);
            }
        }

        // Fit map to show all results
        if (results.length > 1) {
            this.map.fitBounds(bounds, { padding: [30, 30] });
        } else if (results.length === 1) {
            this.map.setView(results[0].coords, 14);
        }

        console.log(`🔍 Search for "${searchTerm}" found ${results.length} results`);
    }

    clearSearchHighlights() {
        this.markers.forEach(marker => {
            marker.getElement().classList.remove('search-highlight');
        });
    }

    showNoResultsMessage(searchTerm) {
        // Remove any existing message first
        this.hideNoResultsMessage();
        
        const message = document.createElement('div');
        message.className = 'no-results-message';
        message.innerHTML = `
            <div style="text-align: center; padding: 20px; background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 5px; margin: 10px 0;">
                <i class="fas fa-search" style="font-size: 2em; color: #f39c12; margin-bottom: 10px;"></i>
                <h4 style="margin: 0 0 10px 0; color: #856404;">${this.languageManager.translate('noResults')} "${searchTerm}"</h4>
                <p style="margin: 0; color: #856404;">${this.languageManager.translate('tryDifferent')}</p>
            </div>
        `;
        
        document.querySelector('.controls-panel').after(message);
    }

    hideNoResultsMessage() {
        const existingMessage = document.querySelector('.no-results-message');
        if (existingMessage) {
            existingMessage.remove();
        }
    }

    // Navigation functionality
    startNavigationToSite(siteId) {
        const site = this.sites.find(s => s.id === siteId);
        if (!site) {
            console.error('Site not found:', siteId);
            return;
        }

        if (!this.userLocation) {
            alert(this.languageManager.translate('enableLocation'));
            this.getUserLocation();
            return;
        }

        this.selectedDestination = site;
        this.calculateRoute();
    }

    calculateRoute() {
        if (!this.userLocation || !this.selectedDestination) return;

        this.clearRoute();

        this.routingControl = L.Routing.control({
            waypoints: [
                L.latLng(this.userLocation[0], this.userLocation[1]),
                L.latLng(this.selectedDestination.coords[0], this.selectedDestination.coords[1])
            ],
            routeWhileDragging: false,
            showAlternatives: false,
            fitSelectedRoutes: true,
            show: false,
            lineOptions: {
                styles: [{ color: '#3498db', opacity: 0.8, weight: 6 }]
            },
            createMarker: function(i, waypoint, n) {
                return null; // Use our own markers
            }
        }).addTo(this.map);

        this.routingControl.on('routesfound', (e) => {
            const route = e.routes[0];
            this.updateRouteInfo(route);
            this.showNavigationPanel();
        });

        this.routingControl.on('routingerror', (e) => {
            console.error('Routing error:', e.error);
            this.showNotification(this.languageManager.translate('routeError'), 'error');
        });
    }

    updateRouteInfo(route) {
        const distance = (route.summary.totalDistance / 1000).toFixed(1);
        const duration = Math.round(route.summary.totalTime / 60);
        
        document.getElementById('route-destination').textContent = this.selectedDestination.name;
        document.getElementById('route-distance').textContent = `${distance} ${this.languageManager.translate('kilometers')}`;
        document.getElementById('route-duration').textContent = `${duration} ${this.languageManager.translate('minutes')}`;
    }

    updateNavigationInfo(site) {
        document.getElementById('route-destination').textContent = site.name;
    }

    clearRoute() {
        if (this.routingControl) {
            this.map.removeControl(this.routingControl);
            this.routingControl = null;
        }
    }

    // Favorites functionality
    toggleFavorite(siteId) {
        const isFavorited = this.state.toggleFavorite(siteId);
        this.renderFavorites();
        
        // Update marker popup
        const marker = this.markers.get(siteId);
        if (marker) {
            const site = marker.siteData;
            marker.setPopupContent(this.createPopupContent(site));
            if (marker.isPopupOpen()) {
                marker.openPopup();
            }
        }
        
        return isFavorited;
    }

    renderFavorites() {
        const favoritesList = document.getElementById('favorites-list');
        const noFavorites = document.getElementById('no-favorites');
        
        favoritesList.innerHTML = '';
        
        if (this.state.favorites.size === 0) {
            noFavorites.style.display = 'block';
            return;
        }
        
        noFavorites.style.display = 'none';
        
        this.state.favorites.forEach(siteId => {
            const site = this.sites.find(s => s.id === siteId);
            if (site) {
                const favoriteItem = document.createElement('div');
                favoriteItem.className = 'favorite-item';
                favoriteItem.innerHTML = `
                    <div class="favorite-info">
                        <div class="favorite-name">${site.name}</div>
                        <div class="favorite-category">${site.category}</div>
                    </div>
                    <button class="remove-favorite" onclick="app.toggleFavorite('${site.id}')" title="Remove from favorites">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                favoritesList.appendChild(favoriteItem);
            }
        });
    }

    // Tour planning functionality
    addToTour(siteId) {
        this.state.addTourStop(siteId);
        this.renderTourStops();
        this.showNotification(this.languageManager.translate('addedToTour'), 'success');
    }

    renderTourStops() {
        const tourStopsContainer = document.getElementById('tour-stops');
        tourStopsContainer.innerHTML = '';

        this.state.tourStops.forEach((siteId, index) => {
            const site = this.sites.find(s => s.id === siteId);
            if (site) {
                const stopElement = document.createElement('div');
                stopElement.className = 'tour-stop';
                stopElement.innerHTML = `
                    <div class="stop-number">${index + 1}</div>
                    <select class="stop-selector" onchange="app.updateTourStop(${index}, this.value)">
                        <option value="">Select a site...</option>
                        ${this.sites.map(s => 
                            `<option value="${s.id}" ${s.id === siteId ? 'selected' : ''}>${s.name}</option>`
                        ).join('')}
                    </select>
                    <button class="remove-stop" onclick="app.removeTourStop(${index})" title="Remove stop">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                tourStopsContainer.appendChild(stopElement);
            }
        });

        this.toggleTourPanel();
    }

    updateTourStop(index, newSiteId) {
        if (!newSiteId) return;
        this.state.tourStops[index] = newSiteId;
        this.state.saveState();
        this.showNotification(this.languageManager.translate('tourUpdated'), 'info');
    }

    removeTourStop(index) {
        this.state.tourStops.splice(index, 1);
        this.state.saveState();
        this.renderTourStops();
        this.showNotification(this.languageManager.translate('stopRemoved'), 'warning');
    }

    calculateTourRoute() {
        if (this.state.tourStops.length < 2) {
            this.showNotification(this.languageManager.translate('addStopsError'), 'error');
            return;
        }

        if (!this.userLocation) {
            this.showNotification(this.languageManager.translate('enableLocation'), 'error');
            this.getUserLocation();
            return;
        }

        this.clearTourRoute();

        const waypoints = this.state.tourStops.map(siteId => {
            const site = this.sites.find(s => s.id === siteId);
            return L.latLng(site.coords[0], site.coords[1]);
        });

        // Add user location as starting point
        waypoints.unshift(L.latLng(this.userLocation[0], this.userLocation[1]));

        this.tourRoutingControl = L.Routing.control({
            waypoints: waypoints,
            routeWhileDragging: false,
            showAlternatives: false,
            fitSelectedRoutes: true,
            show: false,
            lineOptions: {
                styles: [{ color: '#e67e22', opacity: 0.8, weight: 6 }]
            },
            createMarker: function() { return null; }
        }).addTo(this.map);

        this.tourRoutingControl.on('routesfound', (e) => {
            const route = e.routes[0];
            const totalDistance = (route.summary.totalDistance / 1000).toFixed(1);
            const totalDuration = Math.round(route.summary.totalTime / 60);
            
            document.getElementById('tour-stats').innerHTML = `
                <div><strong>${this.languageManager.translate('totalDistance')}:</strong> ${totalDistance} km</div>
                <div><strong>${this.languageManager.translate('estimatedTime')}:</strong> ${totalDuration} ${this.languageManager.translate('minutes')}</div>
                <div><strong>${this.languageManager.translate('numberOfStops')}:</strong> ${this.state.tourStops.length}</div>
            `;
            document.getElementById('tour-summary').style.display = 'block';
            
            this.showNotification(this.languageManager.translate('tourCalculated'), 'success');
        });

        this.tourRoutingControl.on('routingerror', (e) => {
            console.error('Tour routing error:', e.error);
            this.showNotification(this.languageManager.translate('tourError'), 'error');
        });
    }

    clearTourRoute() {
        if (this.tourRoutingControl) {
            this.map.removeControl(this.tourRoutingControl);
            this.tourRoutingControl = null;
        }
        document.getElementById('tour-summary').style.display = 'none';
    }

    clearTour() {
        this.state.clearTour();
        this.renderTourStops();
        this.clearTourRoute();
        this.showNotification(this.languageManager.translate('tourCleared'), 'info');
    }

    // Location services
    getUserLocation() {
        if (!navigator.geolocation) {
            this.showNotification(this.languageManager.translate('geolocationError'), 'error');
            return;
        }

        const locateBtn = document.getElementById('locate-btn');
        locateBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${this.languageManager.translate('locating')}`;
        locateBtn.disabled = true;

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                const accuracy = position.coords.accuracy;

                this.userLocation = [lat, lng];

                // Update or create location marker
                if (this.currentLocationMarker) {
                    this.currentLocationMarker.setLatLng([lat, lng]);
                } else {
                    this.currentLocationMarker = L.marker([lat, lng], {
                        icon: L.divIcon({
                            className: 'current-location-marker',
                            html: '<div style="background-color: #2196F3; border: 3px solid white; border-radius: 50%; width: 20px; height: 20px; box-shadow: 0 0 10px rgba(0,0,0,0.3);"></div>',
                            iconSize: [20, 20]
                        })
                    }).addTo(this.map).bindPopup(`${this.languageManager.translate('youAreHere')}<br>${this.languageManager.translate('accuracy')}: ${Math.round(accuracy)} meters`);
                }

                this.map.setView([lat, lng], 15);
                locateBtn.innerHTML = `<i class="fas fa-location-crosshairs"></i> ${this.languageManager.translate('myLocation')}`;
                locateBtn.disabled = false;
                this.showNotification(this.languageManager.translate('locationFound'), 'success');
            },
            (error) => {
                let message = this.languageManager.translate('locationError');
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        message += this.languageManager.translate('locationPermission');
                        break;
                    case error.POSITION_UNAVAILABLE:
                        message += this.languageManager.translate('locationUnavailable');
                        break;
                    case error.TIMEOUT:
                        message += this.languageManager.translate('locationTimeout');
                        break;
                }
                this.showNotification(message, 'error');
                locateBtn.innerHTML = `<i class="fas fa-location-crosshairs"></i> ${this.languageManager.translate('myLocation')}`;
                locateBtn.disabled = false;
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 60000
            }
        );
    }

    // UI Panel Management
    showNavigationPanel() {
        document.getElementById('navigation-panel').style.display = 'block';
    }

    hideNavigationPanel() {
        document.getElementById('navigation-panel').style.display = 'none';
    }

    toggleFavoritesPanel() {
        const panel = document.getElementById('favorites-panel');
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
    }

    toggleTourPanel() {
        const panel = document.getElementById('tour-panel');
        panel.style.display = this.state.tourStops.length > 0 ? 'block' : 'none';
    }

    // Notification system
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div style="position: fixed; top: 80px; right: 20px; background: ${this.getNotificationColor(type)}; 
                       color: white; padding: 12px 20px; border-radius: 5px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); 
                       z-index: 10000; display: flex; align-items: center; gap: 10px; max-width: 300px;">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    getNotificationColor(type) {
        const colors = {
            success: '#27ae60',
            error: '#e74c3c',
            warning: '#f39c12',
            info: '#3498db'
        };
        return colors[type] || '#3498db';
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-triangle',
            warning: 'exclamation-circle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    // Filter functionality - UPDATED to track current filter
    applyFilter(filter) {
        this.currentFilter = filter;
        this.markers.forEach((marker, siteId) => {
            const site = marker.siteData;
            if (filter === 'all' || site.category === filter) {
                this.map.addLayer(marker);
            } else {
                this.map.removeLayer(marker);
            }
        });
        
        // Clear any existing search results when filter changes
        this.clearSearchHighlights();
        this.hideNavigationPanel();
    }

    // Filter functionality
    initEventListeners() {
        // Location
        document.getElementById('locate-btn').addEventListener('click', () => this.getUserLocation());

        // Navigation
        document.getElementById('start-navigation').addEventListener('click', () => {
            if (this.selectedDestination) {
                this.calculateRoute();
            }
        });
        document.getElementById('cancel-navigation').addEventListener('click', () => {
            this.clearRoute();
            this.hideNavigationPanel();
        });

        // Favorites
        document.getElementById('favorites-btn').addEventListener('click', () => this.toggleFavoritesPanel());

        // Tour Planning
        document.getElementById('tour-plan-btn').addEventListener('click', () => {
            this.toggleTourPanel();
            if (document.getElementById('tour-panel').style.display === 'block') {
                this.renderTourStops();
            }
        });
        document.getElementById('add-stop').addEventListener('click', () => {
            if (this.sites.length > 0) {
                this.addToTour(this.sites[0].id);
            }
        });
        document.getElementById('calculate-tour').addEventListener('click', () => this.calculateTourRoute());
        document.getElementById('clear-tour').addEventListener('click', () => this.clearTour());

        // Reset Map
        document.getElementById('reset-map-btn').addEventListener('click', () => this.resetMap());

        // Clear Search
        document.getElementById('clear-search').addEventListener('click', () => {
            document.getElementById('search-input').value = '';
            this.clearSearchHighlights();
            this.hideNavigationPanel();
            this.hideNoResultsMessage();
            this.searchManager.hideSuggestions();
        });

        // Filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.target.getAttribute('data-filter');
                this.applyFilter(filter);
                
                // Update active state
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });

        // Performance stats toggle
        document.querySelector('.stats-toggle').addEventListener('click', (e) => {
            e.stopPropagation();
            document.getElementById('performance-stats').classList.toggle('expanded');
        });
    }

    resetMap() {
        this.map.setView([0.3476, 32.5825], 9);
        this.clearSearchHighlights();
        this.clearRoute();
        this.clearTourRoute();
        this.hideNavigationPanel();
        this.hideNoResultsMessage();
        document.getElementById('search-input').value = '';
        this.searchManager.hideSuggestions();
        
        // Reset filters
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
        this.applyFilter('all');
        
        this.showNotification(this.languageManager.translate('mapReset'), 'info');
    }

    updatePerformanceStats() {
        setInterval(() => {
            this.performance.updateDisplay();
        }, 1000);
    }
}

// Performance Monitor
class PerformanceMonitor {
    constructor() {
        this.markers = 0;
        this.memoryUsage = 0;
        this.loadTime = 0;
        this.startTime = performance.now();
        this.init();
    }

    init() {
        if (performance.memory) {
            setInterval(() => {
                this.memoryUsage = Math.round(performance.memory.usedJSHeapSize / 1048576);
                this.updateDisplay();
            }, 2000);
        }

        window.addEventListener('load', () => {
            this.loadTime = performance.now() - this.startTime;
            this.updateDisplay();
        });
    }

    updateMarkerCount(count) {
        this.markers = count;
        this.updateDisplay();
    }

    updateDisplay() {
        document.getElementById('marker-count').textContent = this.markers;
        document.getElementById('memory-usage').textContent = `${this.memoryUsage} MB`;
        document.getElementById('load-time').textContent = `${Math.round(this.loadTime)}ms`;
    }
}

// App State
class AppState {
    constructor() {
        this.favorites = new Set();
        this.tourStops = [];
        this.loadState();
    }

    saveState() {
        const state = {
            favorites: Array.from(this.favorites),
            tourStops: this.tourStops
        };
        localStorage.setItem('ugandaTourism_state', JSON.stringify(state));
    }

    loadState() {
        try {
            const saved = localStorage.getItem('ugandaTourism_state');
            if (saved) {
                const state = JSON.parse(saved);
                this.favorites = new Set(state.favorites || []);
                this.tourStops = state.tourStops || [];
            }
        } catch (e) {
            console.warn('Failed to load saved state');
        }
    }

    toggleFavorite(siteId) {
        if (this.favorites.has(siteId)) {
            this.favorites.delete(siteId);
        } else {
            this.favorites.add(siteId);
        }
        this.saveState();
        return this.favorites.has(siteId);
    }

    isFavorite(siteId) {
        return this.favorites.has(siteId);
    }

    addTourStop(siteId) {
        if (!this.tourStops.includes(siteId)) {
            this.tourStops.push(siteId);
            this.saveState();
        }
    }

    removeTourStop(siteId) {
        this.tourStops = this.tourStops.filter(id => id !== siteId);
        this.saveState();
    }

    clearTour() {
        this.tourStops = [];
        this.saveState();
    }
}


// Initialize the application
const app = new UgandaTourismApp();

// Global function for performance stats toggle
function toggleStats() {
    document.getElementById('performance-stats').classList.toggle('expanded');
}

// Export for global access
window.app = app;