
"use strict";

// ========================================
// 1. SELECTORES
// ========================================

const html = document.documentElement;
// const themeToggle = document.querySelector("#theme-toggle");
// const themeIcon = document.querySelector("#theme-icon");
const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");
const currentYear = document.querySelector("#current-year");

// ========================================
// 3. MENÚ PARA MÓVILES
// ========================================

function closeMenu() {
    if (!menuToggle || !mainNav) return;

    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
}

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("is-open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú" : "Abrir menú"
        );
    });

    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) {
            closeMenu();
        }
    });
}

// ========================================
// 4. AÑO AUTOMÁTICO DEL PIE DE PÁGINA
// ========================================

if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}

// ========================================
// 5. ANIMACIONES AL DESPLAZARSE
// ========================================

// const revealElements = document.querySelectorAll(".reveal");
// const reduceMotion = window.matchMedia(
//     "(prefers-reduced-motion: reduce)"
// ).matches;

// if ("IntersectionObserver" in window && !reduceMotion) {
//     const revealObserver = new IntersectionObserver(
//         (entries, observer) => {
//             entries.forEach((entry) => {
//                 if (entry.isIntersecting) {
//                     entry.target.classList.add("is-visible");
//                     observer.unobserve(entry.target);
//                 }
//             });
//         },
//         {
//             threshold: 0.12,
//             rootMargin: "0px 0px -35px 0px"
//         }
//     );

//     revealElements.forEach((element) => {
//         revealObserver.observe(element);
//     });
// } else {
//     revealElements.forEach((element) => {
//         element.classList.add("is-visible");
//     });
// }

// ========================================
// 6. FILTROS DE LA PÁGINA DE PROYECTOS
// ========================================

const searchInput = document.querySelector("#project-search");
const technologyFilter = document.querySelector("#technology-filter");
const projectCards = document.querySelectorAll(".project-card");
const resultsCount = document.querySelector("#results-count");
const noResults = document.querySelector("#no-results");

if (searchInput && technologyFilter) {
    function filterProjects() {
        const query = searchInput.value.trim().toLowerCase();
        const selectedTechnology = technologyFilter.value.toLowerCase();

        let visibleCount = 0;

        projectCards.forEach((card) => {
            const searchableText = card.dataset.search || "";
            const technologies = (card.dataset.technologies || "")
                .toLowerCase()
                .split(",");

            const matchesText = searchableText.includes(query);

            const matchesTechnology =
                !selectedTechnology ||
                technologies.includes(selectedTechnology);

            const isVisible = matchesText && matchesTechnology;

            card.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }
        });

        if (resultsCount) {
            resultsCount.textContent =
                `${visibleCount} ${visibleCount === 1 ? "proyecto encontrado" : "proyectos encontrados"}`;
        }

        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }
    }

    searchInput.addEventListener("input", filterProjects);
    technologyFilter.addEventListener("change", filterProjects);
}


// ========================================
// 7. PALETAS DE COLORES
// ========================================
// [nombre, modo, fondo, tarjeta, texto, acento, botón, secundario, efecto1, efecto2]
const PALETTES = {
    // OSCUROS
    midnight: ["Medianoche", "dark", "#0b1020", "#141d31", "#edf2ff", "#a5b4fc", "#6366f1", "#67e8f9", "#818cf8", "#67e8f9"],
    ocean: ["Océano", "dark", "#06141f", "#0d2233", "#e6f6ff", "#38bdf8", "#0369a1", "#2dd4bf", "#38bdf8", "#2dd4bf"],
    burgundy: ["Borgoña", "dark", "#17080d", "#261018", "#fff0f3", "#fda4af", "#be123c", "#fb7185", "#fb7185", "#fda4af"],
    sand: ["Arena", "dark", "#16110b", "#231c13", "#fbf3e4", "#e8c995", "#95602f", "#d6a76c", "#e8c995", "#d6a76c"],
    forest: ["Bosque", "dark", "#08130d", "#102118", "#ecf8ee", "#86b66b", "#2f6f3f", "#5bb8a0", "#86efac", "#5bb8a0"],
    lavender: ["Lavanda", "dark", "#100b1f", "#1c1533", "#f3efff", "#c4b5fd", "#7c3aed", "#f0abfc", "#c4b5fd", "#f0abfc"],
    graphite: ["Grafito", "dark", "#111315", "#1c1f23", "#f1f3f5", "#cbd5e1", "#475569", "#fb923c", "#fb923c", "#cbd5e1"],
    coral: ["Coral", "dark", "#1a0f12", "#2a191d", "#fff2ee", "#ffad86", "#c73e58", "#fb7185", "#ffad86", "#fb7185"],
    emerald: ["Esmeralda", "dark", "#03140f", "#0a241c", "#e9fff7", "#34d399", "#047857", "#a3e635", "#34d399", "#a3e635"],
    cyber: ["Cyber", "dark", "#08070f", "#14111f", "#f5f3ff", "#22d3ee", "#a21caf", "#e879f9", "#22d3ee", "#e879f9"],
    sunset: ["Atardecer", "dark", "#160c18", "#261529", "#fff1e8", "#fdba74", "#c2410c", "#f472b6", "#fb923c", "#f472b6"],
    amoled: ["Negro puro", "dark", "#000000", "#0d0d0d", "#fafafa", "#e5e5e5", "#525252", "#a3a3a3", "#ffffff", "#a3a3a3"],
    gold: ["Oro", "dark", "#0f0d08", "#1b1810", "#fdf8e8", "#facc15", "#8a6500", "#f59e0b", "#facc15", "#f59e0b"],

    // CLAROS
    snow: ["Nieve", "light", "#ffffff", "#ffffff", "#242338", "#37316e", "#37316e", "#7c3aed", "#a78bfa", "#ffffff"],
    sky: ["Cielo", "light", "#f3f9ff", "#ffffff", "#10243d", "#0369a1", "#0369a1", "#0891b2", "#38bdf8", "#bae6fd"],
    mint: ["Menta", "light", "#f2fbf7", "#ffffff", "#12302a", "#047857", "#047857", "#0d9488", "#34d399", "#a7f3d0"],
    rose: ["Rosa", "light", "#fff5f7", "#ffffff", "#3b1724", "#be185d", "#be185d", "#e11d48", "#f472b6", "#fbcfe8"],
    cream: ["Crema", "light", "#fdf9f0", "#fffdf8", "#33281a", "#92590f", "#92590f", "#c2410c", "#fbbf24", "#fde68a"],
    lilac: ["Lila", "light", "#f9f6ff", "#ffffff", "#2a1d45", "#6d28d9", "#6d28d9", "#a21caf", "#c084fc", "#ddd6fe"],
    peach: ["Durazno", "light", "#fff7f2", "#ffffff", "#3a2118", "#c2410c", "#c2410c", "#db2777", "#fb923c", "#fed7aa"],
    pearl: ["Perla", "light", "#f5f6f8", "#ffffff", "#1f2933", "#334155", "#334155", "#64748b", "#cbd5e1", "#ffffff"],
    latte: ["Café latte", "light", "#f6f0e9", "#fffaf5", "#35251c", "#7c4a2d", "#7c4a2d", "#a16207", "#d6a77a", "#f5deb3"],
    navy: ["Marino", "light", "#f7f9fc", "#ffffff", "#172338", "#17365d", "#17365d", "#d62f45", "#e94b55", "#f4c542"],
    teal: ["Turquesa", "light", "#f2fafa", "#ffffff", "#17282e", "#0f6b70", "#0f6b70", "#c2561f", "#2dd4bf", "#ed7847"],
    cherry: ["Cereza", "light", "#fffafa", "#ffffff", "#2d1418", "#b91c1c", "#b91c1c", "#9f1239", "#f87171", "#fecaca"]
};

// PALETAS MULTICOLOR
// [nombre, modo, fondo, tarjeta, texto, acento, botón, secundario, efecto1, efecto2, [5 colores]]
Object.assign(PALETTES, {
    aurora: ["Aurora", "dark", "#07111f", "#0f1d30", "#effaff", "#5eead4", "#4f46e5", "#a78bfa", "#5eead4", "#a78bfa", ["#5eead4", "#38bdf8", "#818cf8", "#c084fc", "#f0abfc"]],
    neon: ["Neón", "dark", "#09060f", "#15101f", "#fbf7ff", "#22d3ee", "#c026d3", "#a3e635", "#22d3ee", "#f472b6", ["#22d3ee", "#a3e635", "#fde047", "#fb7185", "#d946ef"]],
    vapor: ["Vaporwave", "dark", "#140b26", "#221440", "#fdf2ff", "#f9a8d4", "#7c3aed", "#67e8f9", "#f472b6", "#67e8f9", ["#ff71ce", "#b967ff", "#01cdfe", "#05ffa1", "#fffb96"]],
    jewels: ["Joyas", "dark", "#0c0a12", "#17131f", "#f8f4ec", "#d8b46a", "#6d2e63", "#4fb3a5", "#d8b46a", "#4fb3a5", ["#d8b46a", "#b8566f", "#8b5fbf", "#3f7cac", "#2f9e8f"]],
    tropical: ["Tropical", "dark", "#061a1a", "#0d2b2a", "#f2fffb", "#ffd166", "#c2416b", "#06d6a0", "#ffd166", "#06d6a0", ["#ef476f", "#ff9f1c", "#ffd166", "#06d6a0", "#118ab2"]],
    galaxy: ["Galaxia", "dark", "#05040f", "#100d24", "#f1efff", "#a5b4fc", "#5b21b6", "#f0abfc", "#818cf8", "#f0abfc", ["#60a5fa", "#6366f1", "#9333ea", "#db2777", "#fb923c"]],

    candy: ["Dulces", "light", "#fff8fc", "#ffffff", "#2d1638", "#a21caf", "#a21caf", "#0e7490", "#f472b6", "#67e8f9", ["#db2777", "#9333ea", "#2563eb", "#0891b2", "#ea580c"]],
    retro: ["Retro 70s", "light", "#fbf5e9", "#fffdf6", "#33241b", "#9a3412", "#9a3412", "#0f766e", "#fbbf24", "#fb923c", ["#264653", "#2a9d8f", "#c99a2e", "#e76f51", "#9b2226"]],
    pop: ["Pop art", "light", "#fffef8", "#ffffff", "#141414", "#1d4ed8", "#1d4ed8", "#dc2626", "#facc15", "#f87171", ["#1d4ed8", "#dc2626", "#d97706", "#16a34a", "#7c3aed"]],
    spring: ["Primavera", "light", "#f8fcf6", "#ffffff", "#1e2f23", "#15803d", "#15803d", "#be185d", "#86efac", "#f9a8d4", ["#16a34a", "#0d9488", "#6366f1", "#db2777", "#f59e0b"]],
    gallery: ["Galería", "light", "#faf9f7", "#ffffff", "#1f1d2b", "#3b2f63", "#3b2f63", "#9f4f5f", "#c4a35a", "#d69ca5", ["#1f3a5f", "#3b2f63", "#7a3b69", "#9f4f5f", "#a8842c"]]
});
// PALETAS COMBINADAS (el "true" final las agrupa aparte)
Object.assign(PALETTES, {
    terracotta: ["Terracota y salvia", "light", "#faf6f0", "#fffdf9", "#2f2a26", "#9c4a2f", "#9c4a2f", "#5f7256", "#e07a5f", "#81b29a", ["#9c4a2f", "#d98e5f", "#c9a66b", "#81936f", "#3d5a50"], true],
    porcelain: ["Porcelana", "light", "#f6f8fc", "#ffffff", "#17223b", "#1e3a8a", "#1e3a8a", "#8a6d3b", "#60a5fa", "#d6b77a", ["#1e3a8a", "#3b6fb6", "#8fb3d9", "#b89255"], true],
    mintchoco: ["Menta y cacao", "light", "#f5faf7", "#ffffff", "#2b211d", "#6b3f2e", "#6b3f2e", "#2f7d6b", "#7ed6bd", "#d8a47f", ["#4a2c22", "#8c5a43", "#3f9d86", "#9ed9c5"], true],
    raspberry: ["Frambuesa marina", "light", "#fdf7f8", "#ffffff", "#1d2440", "#9d174d", "#9d174d", "#1e3a5f", "#f472a6", "#7dd3fc", ["#1d2a57", "#3f4f8c", "#9d174d", "#d6487e", "#f09a9d"], true],
    winegold: ["Vino y oro", "dark", "#14090d", "#241117", "#fbf1e6", "#e3bd74", "#8c2341", "#d9798b", "#e3bd74", "#d9798b", ["#7a1f3d", "#b23a55", "#d9798b", "#e3bd74"], true],
    nordic: ["Bosque nórdico", "dark", "#0b1412", "#13221e", "#eef5ef", "#a7c4a0", "#3f6b57", "#d9b26f", "#a7c4a0", "#d9b26f", ["#2f5d50", "#5e8c72", "#a7c4a0", "#e4d8b4", "#d9b26f"], true],
    grape: ["Uva y durazno", "dark", "#130d1c", "#211730", "#fbf0ee", "#f4a98a", "#6d3b8c", "#c77dba", "#f4a98a", "#c77dba", ["#5b3a8e", "#8e4a9e", "#c65d8b", "#ee8a7a", "#f7bd8f"], true],
    reef: ["Arrecife", "dark", "#06141c", "#0d232f", "#edf9fa", "#7fd1cb", "#1d6a7a", "#ff8a73", "#7fd1cb", "#ff8a73", ["#155e75", "#2a8f98", "#7fd1cb", "#f2e3c6", "#ffb08a", "#ef6f61"], true],
    carbonlime: ["Carbón y lima", "dark", "#0e1011", "#1a1d1f", "#f4f6f0", "#c8e66b", "#4d6b1f", "#8fbcae", "#c8e66b", "#8fbcae", ["#c8e66b", "#7fa650", "#8fbcae", "#d9ddd2"], true],
    mocha: ["Café y turquesa", "dark", "#16100d", "#261c17", "#f8efe6", "#d9a679", "#80502f", "#63b7b0", "#d9a679", "#63b7b0", ["#8a5a3b", "#d9a679", "#f0d9bd", "#63b7b0", "#2f7f7b"], true]
});
// PALETAS SÓLIDAS: [nombre, botones, acento, fondo suave, borde, texto]
Object.entries({
    cobalt: ["Cobalto y oliva", "#2447D6", "#5B7300", "#F3F6FF", "#D5DDF5", "#111A33"],
    jade: ["Tinta y jade", "#17202E", "#00795C", "#F3F7F6", "#D6E3DF", "#17202E"],
    plum: ["Ciruela y salvia", "#5B2A5E", "#4A735D", "#F7F5F8", "#E3DBE6", "#241A26"],
    petrol: ["Petróleo y violeta", "#155E75", "#6650A4", "#F2F8FA", "#D3E5EB", "#102A33"],
    olive: ["Oliva y azul", "#47581F", "#2F5D8C", "#F7F8F1", "#DEE2CD", "#1F2416"]
}).forEach(([id, [name, button, accent, soft, border, text]]) => {
    PALETTES[id] = [name, "light", "#ffffff", "#ffffff", text, button, button, accent,
        accent, "#ffffff", null, false, { soft, border }];
});
// ESTILOS: [nombre, estilo, modo, fondo, tarjeta, texto, botón, acento, suave, borde]
Object.entries({
    glass1: ["Cristal azul", "glass", "light", "#eef4ff", "#ffffff", "#14213d", "#1d4ed8", "#0e7490", "#dbeafe", "#bfdbfe"],
    glass2: ["Cristal nocturno", "glass", "dark", "#0a0e1f", "#161c36", "#f1f4ff", "#6d5ae6", "#5eead4", "#1b2244", "#38427a"],
    mesh1: ["Aurora boreal", "mesh", "dark", "#06121a", "#0e202b", "#ecfbff", "#0f766e", "#a3e635", "#123040", "#24505a"],
    mesh2: ["Amanecer", "mesh", "light", "#fffaf7", "#ffffff", "#31192b", "#8b2f6b", "#c2410c", "#fdeee8", "#f1d3d0"],
    flat1: ["Suizo", "flat", "light", "#ffffff", "#f4f4f2", "#111111", "#d62828", "#1d3557", "#ececea", "#d8d8d5"],
    flat2: ["Bloque marino", "flat", "dark", "#101a2e", "#1a2844", "#f4f6fb", "#f2c14e", "#7bdff2", "#22345a", "#33497a"],
    brutal1: ["Brutal amarillo", "brutal", "light", "#fffbea", "#ffffff", "#141414", "#ffd60a", "#3a0ca3", "#fff3b0", "#141414"],
    brutal2: ["Brutal menta", "brutal", "light", "#effff8", "#ffffff", "#10231c", "#5ef2b5", "#b5179e", "#d4fbea", "#10231c"],
    neon1: ["Neón magenta", "neon", "dark", "#08050f", "#120c1f", "#fbf5ff", "#e11d8f", "#22d3ee", "#1a1030", "#6b21a8"],
    neon2: ["Neón verde", "neon", "dark", "#030a07", "#0a1711", "#eafff3", "#39ff88", "#d9f99d", "#0d2117", "#1f7a4d"],
    edit1: ["Revista", "editorial", "light", "#fbf9f4", "#ffffff", "#1c1b19", "#1c1b19", "#8c2f1b", "#f2eee4", "#cfc8b8"],
    edit2: ["Galería nocturna", "editorial", "dark", "#111110", "#191917", "#f4f0e6", "#e8e0cc", "#c9a227", "#22211e", "#45423a"],
    soft1: ["Nube lila", "soft", "light", "#f7f4ff", "#ffffff", "#2e2450", "#6d4aff", "#c0267e", "#ede7ff", "#ddd3ff"],
    soft2: ["Nube menta", "soft", "light", "#f1fbf8", "#ffffff", "#153a35", "#0f8a78", "#5b5bd6", "#dcf5ee", "#c3ebe0"],
    term1: ["Terminal", "terminal", "dark", "#0a0f0a", "#101810", "#d8ffd8", "#22c55e", "#facc15", "#142014", "#2f5d34"],
    term2: ["Editor de código", "terminal", "dark", "#1e1e2e", "#27273a", "#e6e9ff", "#89b4fa", "#f9a8d4", "#2e2e45", "#585b7a"],
    retro1: ["Vintage", "retro", "light", "#f5ecd9", "#fbf5e8", "#3b2a1a", "#1f5f5b", "#b23a1e", "#ecdfc2", "#8a7150"],
    retro2: ["Vinilo", "retro", "dark", "#1d1420", "#2a1d2e", "#fbeedb", "#e76f51", "#e9c46a", "#35253a", "#8a6a7a"],
    line1: ["Plano técnico", "outline", "light", "#f7fbff", "#ffffff", "#0b2545", "#13497b", "#0077b6", "#e8f3fc", "#8fb8de"],
    line2: ["Línea dorada", "outline", "dark", "#0c0c10", "#121218", "#f6f1e7", "#d4af6a", "#9ad1d4", "#1a1a22", "#6d5c3a"]
}).forEach(([id, [name, style, mode, bg, surface, text, button, accent, soft, border]]) => {
    PALETTES[id] = [name, mode, bg, surface, text, accent, button, accent,
        accent, "#ffffff", null, false, { soft, border, style }];
});
// MÁS ESTILOS: [nombre, estilo, modo, fondo, tarjeta, texto, botón, acento, suave, borde]
Object.entries({
    clay1: ["Plastilina uva", "clay", "light", "#eee9ff", "#f7f4ff", "#2d2352", "#6d4aff", "#c02672", "#e2dbff", "#c9bdfb"],
    clay2: ["Plastilina durazno", "clay", "light", "#fff0e8", "#fff8f4", "#44261b", "#c2451e", "#0f766e", "#ffe1d1", "#f6c3a8"],
    stick1: ["Stickers azul", "sticker", "light", "#e9f4ff", "#ffffff", "#132a43", "#155eef", "#d92d20", "#d5eaff", "#a9d1ff"],
    stick2: ["Stickers lima", "sticker", "light", "#f4fbe4", "#ffffff", "#233010", "#4d7c0f", "#7e22ce", "#e7f6c2", "#c5e384"],
    holo1: ["Holograma", "holo", "dark", "#0b0b16", "#151527", "#f5f5ff", "#7c5cff", "#5ef1ff", "#1d1d35", "#3b3b66"],
    holo2: ["Perla iridiscente", "holo", "light", "#fbfaff", "#ffffff", "#25223a", "#5b4bc4", "#b0267a", "#f1eefc", "#ddd7f5"],
    pixel1: ["Arcade", "pixel", "dark", "#12102a", "#1d1a3f", "#fff9e6", "#ffcc00", "#00e5ff", "#28245a", "#ff4d8d"],
    pixel2: ["Consola retro", "pixel", "light", "#dfe8c8", "#eef4dc", "#1f2b14", "#3b5d1f", "#8a3b12", "#cfdcae", "#3b5d1f"],
    deco1: ["Art déco", "deco", "dark", "#0d1117", "#141b24", "#f7efdc", "#d4a94e", "#6fc2b0", "#1a2430", "#8d7438"],
    deco2: ["Gran hotel", "deco", "light", "#f9f4e8", "#fffcf4", "#1d2b28", "#14534a", "#8a6416", "#efe6d0", "#bfa15a"],
    org1: ["Orgánico selva", "organic", "dark", "#0e1a14", "#17291f", "#f0f7ee", "#9bd36a", "#f4a261", "#1e3428", "#3c6049"],
    org2: ["Orgánico arena", "organic", "light", "#f8f1e7", "#fffaf2", "#3a2c20", "#8c4a2f", "#3f6b4f", "#efe2cf", "#d9c3a3"],
    y2k1: ["Y2K chicle", "y2k", "light", "#fdf0fb", "#ffffff", "#3a1248", "#c026a8", "#2563eb", "#fadcf5", "#eeb0e4"],
    y2k2: ["Y2K cromo", "y2k", "dark", "#0a1024", "#141d3c", "#eef4ff", "#38bdf8", "#f472d0", "#1b2750", "#4a5f9e"],
    comic1: ["Cómic", "comic", "light", "#fffdf2", "#ffffff", "#17171c", "#e11d48", "#1d4ed8", "#ffef9f", "#17171c"],
    comic2: ["Cómic nocturno", "comic", "dark", "#161622", "#22223a", "#ffffff", "#ffd23f", "#4cc9f0", "#2c2c4a", "#f5f5f5"]
}).forEach(([id, [name, style, mode, bg, surface, text, button, accent, soft, border]]) => {
    PALETTES[id] = [name, mode, bg, surface, text, accent, button, accent,
        accent, "#ffffff", null, false, { soft, border, style }];
});
// ESTILOS CON MEZCLAS: [nombre, estilo, modo, fondo, tarjeta, texto, botón, acento, suave, borde]
Object.entries({
    duo1: ["Dúo índigo y coral", "duo", "light", "#f8f7ff", "#ffffff", "#1d1b3a", "#3730a3", "#c2412d", "#eceaff", "#d7d3fb"],
    duo2: ["Dúo verde y oro", "duo", "dark", "#081511", "#10241d", "#f1faf5", "#0f7a5a", "#f2c14e", "#163128", "#2d5647"],
    blend1: ["Mezcla mora", "blend", "dark", "#110a1c", "#1d1230", "#f7f0ff", "#7e22ce", "#f472b6", "#281a40", "#4c3272"],
    blend2: ["Mezcla laguna", "blend", "light", "#f2fbfc", "#ffffff", "#0f2e36", "#0e6f8a", "#5b4bc4", "#dcf3f6", "#bfe3ea"],
    synth1: ["Synthwave", "synth", "dark", "#12061f", "#1f0d33", "#ffeefd", "#d6249f", "#2de2e6", "#2b1246", "#6b2a8f"],
    synth2: ["Horizonte", "synth", "dark", "#0b1026", "#151b3d", "#fff4e6", "#e2572b", "#ffd166", "#1e2552", "#3d4a8f"],
    paper1: ["Cuaderno", "paper", "light", "#fdfcf7", "#ffffff", "#22304a", "#2b59c3", "#c43d3d", "#eef2fb", "#b9c8ea"],
    paper2: ["Kraft", "paper", "light", "#e9dcc3", "#f6eedc", "#38291a", "#5a3d22", "#1f6f6a", "#ddcba9", "#a98e66"],
    bento1: ["Bento pastel", "bento", "light", "#f6f6f8", "#ffffff", "#1c1c28", "#4f46e5", "#0f766e", "#e9e9f2", "#dcdce8"],
    bento2: ["Bento noche", "bento", "dark", "#0c0c12", "#17171f", "#f4f4fa", "#8b5cf6", "#34d399", "#1f1f2b", "#30303f"],
    stripe1: ["Franjas náuticas", "stripes", "light", "#f7fafc", "#ffffff", "#102a43", "#12355b", "#c0392b", "#e6eef6", "#c5d6e8"],
    stripe2: ["Franjas neón", "stripes", "dark", "#0d0d0d", "#181818", "#fafafa", "#c6f432", "#ff5c8a", "#222222", "#3a3a3a"],
    ribbon1: ["Cinta vino", "ribbon", "light", "#fdf8f8", "#ffffff", "#2b1620", "#7f1d3f", "#8a6416", "#f7e9ec", "#ebcfd6"],
    ribbon2: ["Cinta acero", "ribbon", "dark", "#10151b", "#1a222c", "#eef3f8", "#3b82c4", "#f59e6b", "#222d3a", "#3a4a5e"],
    spot1: ["Reflector violeta", "spot", "dark", "#06050c", "#110f1d", "#f3f1ff", "#6d4aff", "#7dd3fc", "#181530", "#322c5c"],
    spot2: ["Reflector esmeralda", "spot", "dark", "#030b09", "#0b1815", "#eefff9", "#0d8a6a", "#fde68a", "#10251f", "#24493e"]
}).forEach(([id, [name, style, mode, bg, surface, text, button, accent, soft, border]]) => {
    PALETTES[id] = [name, mode, bg, surface, text, accent, button, accent,
        accent, "#ffffff", null, false, { soft, border, style }];
});
// SÓLIDAS CON ESTILO: [nombre, estilo, modo, fondo, tarjeta, texto, botón, acento, suave, borde]
Object.entries({
    band1: ["Bandas océano", "bands", "light", "#ffffff", "#ffffff", "#0c2a3e", "#0b5e8e", "#b4461f", "#e3f1f8", "#c3dfec"],
    band2: ["Bandas bosque", "bands", "dark", "#0c1611", "#14241c", "#e9f5ec", "#2f7d52", "#e8b95b", "#132a1f", "#2c4a39"],
    band3: ["Bandas vino", "bands", "light", "#fffafa", "#ffffff", "#33121f", "#8a1c46", "#0f6b70", "#f8e6ec", "#ecc7d4"],
    mark1: ["Resaltador limón", "marker", "light", "#fffef7", "#ffffff", "#1b1b1b", "#1b1b1b", "#6d28d9", "#fff27a", "#e6dc7a"],
    mark2: ["Resaltador menta", "marker", "light", "#f8fffc", "#ffffff", "#0f2b24", "#0f5f4c", "#be185d", "#b6f5dc", "#a5dcc7"],
    mark3: ["Resaltador nocturno", "marker", "dark", "#101014", "#1a1a21", "#f5f5f7", "#e5484d", "#7ce7ff", "#3a2b6b", "#3b3b4a"],
    ink1: ["Tinta azul", "ink", "light", "#f7f9ff", "#ffffff", "#1c2f7a", "#1c2f7a", "#c2255c", "#e8edff", "#ccd6fb"],
    ink2: ["Tinta sepia", "ink", "light", "#fbf6ec", "#fffbf3", "#4a2f1d", "#6e3f21", "#1f6f6a", "#f2e6d0", "#dcc7a3"],
    ink3: ["Tinta fósforo", "ink", "dark", "#07110d", "#0d1c16", "#a8f0c6", "#1f8a5b", "#ffd166", "#11251c", "#24503c"],
    head1: ["Cabecera coral", "header", "light", "#fdfaf9", "#ffffff", "#2a1c1a", "#c2432f", "#245c73", "#fbe9e5", "#eecfc8"],
    head2: ["Cabecera índigo", "header", "dark", "#0e1020", "#181b33", "#eef0ff", "#5457d6", "#5eead4", "#20244a", "#343a6e"],
    head3: ["Cabecera oliva", "header", "light", "#fafaf3", "#ffffff", "#242814", "#56661f", "#9a3f1f", "#eef0da", "#d8dcb4"],
    side1: ["Lateral petróleo", "bar", "light", "#f6fafa", "#ffffff", "#102c30", "#0f5e66", "#a8431d", "#e2f0f1", "#c2dfe1"],
    side2: ["Lateral ciruela", "bar", "dark", "#150f1a", "#211829", "#f6effa", "#8e4aa8", "#f2b880", "#2b1f36", "#4b3860"],
    side3: ["Lateral grafito", "bar", "light", "#f7f7f8", "#ffffff", "#1c1d21", "#2f3138", "#0a7a55", "#ececef", "#d5d6db"],
    pill1: ["Cápsula cielo", "pill", "light", "#eef7ff", "#ffffff", "#132f4c", "#1565c0", "#7b3fb8", "#d9ecff", "#bddcfb"],
    pill2: ["Cápsula cacao", "pill", "dark", "#17100d", "#251a15", "#f9efe7", "#a65f3e", "#8fd3c1", "#32231c", "#54392c"],
    pill3: ["Cápsula rosa", "pill", "light", "#fff5f8", "#ffffff", "#3d1426", "#c2185b", "#3949ab", "#ffe3ec", "#f7c4d5"]
}).forEach(([id, [name, style, mode, bg, surface, text, button, accent, soft, border]]) => {
    PALETTES[id] = [name, mode, bg, surface, text, accent, button, accent,
        accent, "#ffffff", null, false, { soft, border, style }];
});
// VARIOS COLORES SÓLIDOS: [nombre, estilo, modo, fondo, tarjeta, texto, botón, acento, suave, borde, [5 tonos]]
Object.entries({
    mos1: ["Mosaico joya", "mosaic", "light", "#f8f7f4", "#ffffff", "#1e1b2e", "#3b2f7f", "#9d174d", "#eeebf7", "#d9d4ea", ["#3b2f7f", "#0f5e66", "#9d174d", "#8a4b0f", "#1f4d2e"]],
    mos2: ["Mosaico nocturno", "mosaic", "dark", "#0b0c12", "#15161f", "#f3f3f8", "#4f46b8", "#7dd3c0", "#1b1c29", "#2f3142", ["#35307a", "#14555a", "#7c2249", "#7a3f16", "#27543a"]],
    mos3: ["Mosaico tierra", "mosaic", "light", "#fbf6ee", "#fffdf8", "#33261c", "#8c3f25", "#2f6150", "#f3e8d8", "#e0ccb0", ["#8c3f25", "#2f6150", "#6b4a1f", "#4a3b6b", "#1f4e6b"]],
    dots1: ["Acentos confeti", "trim", "light", "#ffffff", "#ffffff", "#17172a", "#17172a", "#6d28d9", "#f4f4f8", "#e2e2ec", ["#2563eb", "#e11d48", "#d97706", "#059669", "#7c3aed"]],
    dots2: ["Acentos aurora", "trim", "dark", "#080b14", "#101524", "#eef2ff", "#4f5bd5", "#5eead4", "#161c30", "#29324d", ["#5eead4", "#60a5fa", "#a78bfa", "#f472b6", "#fbbf24"]],
    dots3: ["Acentos galería", "trim", "light", "#faf9f6", "#ffffff", "#222020", "#222020", "#8a3b2a", "#f1eee8", "#ddd8cf", ["#8a3b2a", "#b58a2a", "#3f6b4f", "#2f5d7c", "#6b3f6e"]],
    sec1: ["Capítulos vivos", "chapters", "light", "#ffffff", "#ffffff", "#171a2b", "#1d4ed8", "#1d4ed8", "#f3f5fb", "#dde2f0", ["#1d4ed8", "#be123c", "#047857", "#7e22ce", "#b45309"]],
    sec2: ["Capítulos sobrios", "chapters", "light", "#fafafa", "#ffffff", "#20222a", "#1e3a5f", "#1e3a5f", "#f0f1f4", "#dcdee4", ["#1e3a5f", "#5b2a4e", "#2f5141", "#6b4226", "#3f3f66"]]
}).forEach(([id, [name, style, mode, bg, surface, text, button, accent, soft, border, tones]]) => {
    PALETTES[id] = [name, mode, bg, surface, text, accent, button, accent,
        accent, "#ffffff", null, false, { soft, border, style, tones }];
});

const paletteOptions = document.querySelector("#palette-options");

function applyPalette(id) {
    const selected = PALETTES[id] ? id : "midnight";
    const [, mode, bg, surface, text, accent, strong, second, fx1, fx2] = PALETTES[selected];
    const mix = (a, percent, b) => `color-mix(in srgb, ${a} ${percent}%, ${b})`;

    const variables = {
        "--background": bg,
        "--background-soft": mix(accent, 6, bg),
        "--surface": surface,
        "--surface-hover": mix(accent, 10, surface),
        "--text": text,
        "--muted": mix(text, 70, bg),
        "--accent": accent,
        "--accent-strong": strong,
        "--accent-secondary": second,
        "--border": mix(accent, 25, surface),
        "--header-bg": mix(bg, 88, "transparent"),
        "--hero-glow": mix(strong, mode === "dark" ? 22 : 10, "transparent"),
        "--fx1": fx1,
        "--fx2": fx2
    };

    Object.entries(variables).forEach(([name, value]) => html.style.setProperty(name, value));
    html.dataset.theme = mode;
    html.dataset.palette = selected;

    const multi = PALETTES[selected][10];
    const extras = ["--multi", "--multi-list", "--m1", "--m2", "--m3", "--m4", "--m5"];
    extras.forEach((name) => html.style.removeProperty(name));
    html.toggleAttribute("data-multi", Boolean(multi));

    if (multi) {
        html.style.setProperty("--multi", `linear-gradient(110deg, ${multi.join(", ")})`);
        html.style.setProperty("--multi-list", [...multi, multi[0]].join(", "));
        for (let i = 0; i < 5; i++) {
            html.style.setProperty(`--m${i + 1}`, multi[i % multi.length]);
        }
    }

    const solid = PALETTES[selected][12];
    html.toggleAttribute("data-solid", Boolean(solid));
    if (solid) {
        html.style.setProperty("--background-soft", solid.soft);
        html.style.setProperty("--border", solid.border);
    }

    html.dataset.style = PALETTES[selected][12]?.style || STYLE_MAP[selected] || "base";
    applyHero(html.dataset.style);
    const n = parseInt(strong.slice(1), 16);
    const brightness = (n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114;
    html.style.setProperty("--on-button", brightness > 150 ? "#111111" : "#ffffff");

    PALETTES[selected][12]?.tones?.forEach((tone, i) => html.style.setProperty(`--t${i + 1}`, tone));

    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);

    paletteOptions?.querySelectorAll("button").forEach((button) => {
        const active = button.dataset.color === selected;
        button.classList.toggle("is-selected", active);
        button.setAttribute("aria-pressed", String(active));
    });

    try { localStorage.setItem("portfolio-palette", selected); } catch (e) {}
}

if (paletteOptions) {
    const byStyle = (style) => (p) => p[12]?.style === style;
    const groups = [
        ["Mosaico de colores", byStyle("mosaic")],
        ["Varios acentos", byStyle("trim")],
        ["Color por sección", byStyle("chapters")],
        ["Bandas de color", byStyle("bands")],
        ["Resaltador", byStyle("marker")],
        ["Tinta de color", byStyle("ink")],
        ["Tarjetas con cabecera", byStyle("header")],
        ["Barra lateral", byStyle("bar")],
        ["Cápsulas", byStyle("pill")],
        ["Dúos", byStyle("duo")],
        ["Mezclas", byStyle("blend")],
        ["Synthwave", byStyle("synth")],
        ["Papel", byStyle("paper")],
        ["Bento", byStyle("bento")],
        ["Franjas", byStyle("stripes")],
        ["Cintas", byStyle("ribbon")],
        ["Reflector", byStyle("spot")],
        ["Cristal", byStyle("glass")],
        ["Difuminados", byStyle("mesh")],
        ["Planos", byStyle("flat")],
        ["Brutalistas", byStyle("brutal")],
        ["Neón", byStyle("neon")],
        ["Editoriales", byStyle("editorial")],
        ["Suaves", byStyle("soft")],
        ["Programador", byStyle("terminal")],
        ["Retro", byStyle("retro")],
        ["De líneas", byStyle("outline")],
        ["Sólidas", (p) => p[12] && !p[12].style],
        ["Combinadas", (p) => p[11]],
        ["Multicolor", (p) => p[10] && !p[11]],
        ["Oscuros", (p) => !p[10] && !p[12] && p[1] === "dark"],
        ["Claros", (p) => !p[10] && !p[12] && p[1] === "light"],
        ["Plastilina", byStyle("clay")],
        ["Stickers", byStyle("sticker")],
        ["Holográficos", byStyle("holo")],
        ["Pixel", byStyle("pixel")],
        ["Art déco", byStyle("deco")],
        ["Orgánicos", byStyle("organic")],
        ["Y2K", byStyle("y2k")],
        ["Cómic", byStyle("comic")],
    ];

    groups.forEach(([title, belongs]) => {
        paletteOptions.insertAdjacentHTML("beforeend", `<span class="palette-title">${title}</span>`);

        Object.entries(PALETTES).filter(([, p]) => belongs(p)).forEach(([id, p]) => {
            const preview = p[10]
                ? `conic-gradient(${p[10].join(", ")}, ${p[10][0]})`
                : `linear-gradient(135deg, ${p[2]} 50%, ${p[6]} 50%)`;

            paletteOptions.insertAdjacentHTML("beforeend", `
                <button type="button" data-color="${id}">
                    <span class="palette-preview" style="background:${preview}"></span>
                    ${p[0]}
                </button>`);
        });
    });

    paletteOptions.querySelectorAll("button").forEach((button) => {
        button.addEventListener("click", () => applyPalette(button.dataset.color));
    });
}
// ESTILO DE LAS PALETAS ANTERIORES
const STYLE_MAP = {};
Object.entries({
    glass: "midnight ocean aurora porcelain",
    mesh: "sunset galaxy grape tropical",
    flat: "pearl navy cobalt",
    brutal: "pop",
    neon: "cyber neon emerald",
    editorial: "cream gallery winegold plum",
    soft: "rose lilac candy spring",
    terminal: "amoled forest carbonlime jade",
    retro: "sand latte retro mocha",
    outline: "sky petrol snow",
    clay: "peach mint raspberry",
    holo: "lavender vapor",
    deco: "gold jewels burgundy",
    organic: "terracotta nordic olive",
    y2k: "cherry teal",
    sticker: "mintchoco",
    comic: "graphite",
    pixel: "coral reef"
}).forEach(([style, ids]) => ids.split(" ").forEach((id) => { STYLE_MAP[id] = style; }));

// DISEÑOS DE PORTADA: [nombre, saludo, título 1, título 2]
const HEROES = {
    center: ["Centrada", "HOLA, SOY ARENAS", "DESARROLLADOR", "DE SOFTWARE"],
    left: ["Izquierda", "HOLA, SOY ARENAS", "CREO EXPERIENCIAS", "DIGITALES"],
    right: ["Derecha", "JONATHAN ARENAS", "IDEAS QUE SE VUELVEN", "SOFTWARE"],
    bottom: ["Abajo", "PORTAFOLIO", "JONATHAN ARENAS", "DESARROLLADOR"],
    card: ["Tarjeta", "¡QUÉ BUENO VERTE!", "SOY ARENAS", "CREO SOLUCIONES"],
    side: ["Redes al lado", "< HOLA MUNDO />", "PROGRAMO, APRENDO", "Y CREO"],
    giant: ["Gigante", "SOY JONATHAN ARENAS", "DEV", "SOFTWARE"],
    split: ["Dividida", "HOLA, SOY ARENAS", "DISEÑO Y CÓDIGO", "CON PROPÓSITO"]
};

const STYLE_HERO = {
    glass: "card", mesh: "center", flat: "left", brutal: "giant", neon: "side",
    editorial: "split", soft: "center", terminal: "left", retro: "bottom", outline: "right",
    clay: "card", sticker: "left", holo: "giant", pixel: "side", deco: "split",
    organic: "right", y2k: "center", comic: "bottom"
};

paletteOptions?.insertAdjacentHTML("beforebegin", `
    <label class="hero-label">Diseño de portada
        <select id="hero-select">
            <option value="auto">Automático según estilo</option>
            ${Object.entries(HEROES).map(([id, h]) => `<option value="${id}">${h[0]}</option>`).join("")}
        </select>
    </label>`);
const heroSelect = document.querySelector("#hero-select");

function applyHero(style) {
    const choice = heroSelect?.value || "auto";
    const key = choice === "auto" ? STYLE_HERO[style] || "center" : choice;
    const [, eyebrow, first, second] = HEROES[key] || HEROES.center;
    html.dataset.hero = key;

    const hero = document.querySelector(".hero-banner:not(.about-hero)");
    if (!hero) return;
    hero.querySelector(".eyebrow").textContent = eyebrow;
    hero.querySelector("h1").innerHTML = `${first}<br><span class="gradient-text">${second}</span>`;
}

if (heroSelect) {
    try { heroSelect.value = localStorage.getItem("portfolio-hero") || "auto"; } catch (e) {}
    heroSelect.addEventListener("change", () => {
        try { localStorage.setItem("portfolio-hero", heroSelect.value); } catch (e) {}
        applyHero(html.dataset.style);
    });
}

Object.assign(STYLE_HERO, {
    duo: "split", blend: "center", synth: "giant", paper: "left",
    bento: "card", stripes: "bottom", ribbon: "right", spot: "center"
});

Object.assign(STYLE_HERO, {
    bands: "left", marker: "center", ink: "split", header: "card", bar: "left", pill: "center"
});

// ESTILOS DE LETRA Y BOTONES DE LA PORTADA
[
    ["type", "Estilo de letra", { serif: "Serif elegante", condensed: "Condensada", mono: "Código", outline: "Contorno", retro: "Sombra 3D", box: "Cajas", thin: "Fina y espaciada", script: "Manuscrita" }],
    ["buttons", "Estilo de botones", { arrow: "Cápsula con flecha", square: "Cuadrados", line: "Solo borde", under: "Subrayados", solid3d: "Relieve", glass: "Cristal", code: "Corchetes", leaf: "Hoja" }]
].forEach(([key, title, options]) => {
    paletteOptions?.insertAdjacentHTML("beforebegin", `
        <label class="hero-label">${title}
            <select id="hero-${key}">
                <option value="auto">Según la paleta</option>
                ${Object.entries(options).map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}
            </select>
        </label>`);

    const select = document.querySelector(`#hero-${key}`);
    if (!select) return;
    try { select.value = localStorage.getItem(`portfolio-${key}`) || "auto"; } catch (e) {}
    html.setAttribute(`data-${key}`, select.value);
    select.addEventListener("change", () => {
        html.setAttribute(`data-${key}`, select.value);
        try { localStorage.setItem(`portfolio-${key}`, select.value); } catch (e) {}
    });
});

let savedPalette = "midnight";
try { savedPalette = localStorage.getItem("portfolio-palette") || "midnight"; } catch (e) {}
applyPalette(savedPalette);

// ========================================
// 8. PANELES DEL ENCABEZADO
// ========================================

const paletteToggle = document.querySelector("#palette-toggle");
const animationToggle = document.querySelector("#animation-toggle");

const palettePanel = document.querySelector("#palette-panel");
const animationPanel = document.querySelector("#animation-panel");

function closeHeaderPanels() {
    [palettePanel, animationPanel].forEach(panel => {
        if (panel) panel.hidden = true;
    });

    [paletteToggle, animationToggle].forEach(button => {
        if (button) button.setAttribute("aria-expanded", "false");
    });
}

function toggleHeaderPanel(button, panel) {
    if (!button || !panel) return;

    const shouldOpen = panel.hidden;

    closeHeaderPanels();

    panel.hidden = !shouldOpen;
    button.setAttribute("aria-expanded", String(shouldOpen));
}

paletteToggle?.addEventListener("click", () => {
    toggleHeaderPanel(paletteToggle, palettePanel);
});

animationToggle?.addEventListener("click", () => {
    toggleHeaderPanel(animationToggle, animationPanel);
});

document.addEventListener("click", event => {
    const insidePanel = event.target.closest(".header-tool");

    if (!insidePanel) {
        closeHeaderPanels();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeHeaderPanels();
    }
});

// SISTEMA ÚNICO DE ANIMACIONES
const sectionSelect = document.querySelector("#section-animation");
const cardSelect = document.querySelector("#card-animation");

const move = t => [{ opacity: 0, transform: t }, { opacity: 1, transform: "none" }];
const clip = (a, b) => [{ clipPath: a }, { clipPath: b }];
const mask = angle => ({
    mask: `repeating-linear-gradient(${angle}deg, #000 0 var(--p), transparent var(--p) 90px)`,
    frames: [{ "--p": "0px" }, { "--p": "90px" }]
});
const full = "inset(0 0 0 0)";

// ⏱️ TIEMPOS: número más grande = animación más lenta
const TIEMPO = {
    secciones: 1.1,
    tarjetas: 0.5,
    center: 0.9,   // Apertura desde el centro
    steps: 1.1,    // Escalones
    scanner: 1.1   // Escáner
};

const points = (a, b) => clip(`polygon(${a})`, `polygon(${b})`);
const steps = (...transforms) => transforms.map((transform, i) =>
    ({ opacity: i ? 1 : 0, transform }));

const sectionEffects = {
    stripes: ["Franjas alternadas", mask(180)],
    curtain: ["Cortina lateral", { frames: clip("inset(0 100% 0 0)", full) }],
    blinds: ["Persiana vertical", mask(90)],
    center: ["Apertura desde el centro", { easing: "ease-in", frames: points(
        "50% 30vh, 50% 30vh, 50% 30vh, 50% 30vh",
        "0 0, 100% 0, 100% 100vh, 0 100vh") }],
    tiles: ["Mosaico diagonal", mask(45)],
    wave: ["Onda de luz", { frames: [
        { opacity: 0, filter: "blur(8px) brightness(1.8)", transform: "translateY(60px)" },
        { opacity: 1, filter: "none", transform: "none" }] }],
    fade: ["Fundido", { frames: [{ opacity: 0 }, { opacity: 1 }] }],
    double: ["Telón doble", { frames: clip("inset(0 50% 0 50%)", full) }],
    scanner: ["Escáner", { easing: "ease-in", frames: points(
        "0 0, 100% 0, 100% 0, 0 0",
        "0 0, 100% 0, 100% 100vh, 0 100vh") }],
    steps: ["Escalones", { frames: move("translateY(160px)"), easing: "steps(6)" }],
    dots: ["Lluvia de puntos", {
        mask: "radial-gradient(circle, #000 var(--p), transparent calc(var(--p) + 1px)) 0 0 / 60px 60px",
        frames: [{ "--p": "0px" }, { "--p": "45px" }] }],
    diamond: ["Rombo mágico", { frames: points(
        "50% 30vh, 50% 30vh, 50% 30vh, 50% 30vh",
        "50% -100vh, 250% 50vh, 50% 200vh, -150% 50vh") }],
    portal: ["Portal giratorio", { frames: move("scale(.6) rotate(-8deg)") }],
    book: ["Página de libro", { frames: move("perspective(1200px) rotateX(35deg) translateY(90px)") }],
    spring: ["Resorte", { frames: steps(
        "translateY(140px)", "translateY(-30px)", "translateY(14px)", "none") }],
    warp: ["Salto espacial", { frames: [
        { opacity: 0, filter: "blur(12px)", transform: "scale(1.25)" },
        { opacity: 1, filter: "blur(0px)", transform: "none" }] }],
    none: ["Sin efecto", null]
};

const cardEffects = {
    rise: ["Subida marcada", { frames: move("translateY(90px)") }],
    slide: ["Deslizamiento alternado", { frames: move("translateX(-90px)"), alt: move("translateX(90px)") }],
    zoom: ["Zoom de entrada", { frames: move("scale(.65)") }],
    turn: ["Giro suave", { frames: move("perspective(900px) rotateY(60deg)") }],
    focus: ["Desenfoque a enfoque", { frames: [{ opacity: 0, filter: "blur(14px)" }, { opacity: 1, filter: "blur(0px)" }] }],
    diagonal: ["Revelado diagonal", { frames: points("0 0, 0 0, 0 0", "0 0, 200% 0, 0 200%") }],
    flip: ["Volteo 3D", { frames: move("perspective(900px) rotateX(-80deg)") }],
    circle: ["Rotación circular", { frames: move("rotate(-150deg) scale(.4)") }],
    drop: ["Caída desde arriba", { frames: move("translateY(-120px)") }],
    swing: ["Balanceo", { frames: steps("rotate(-12deg)", "rotate(7deg)", "rotate(-3deg)", "none") }],
    jelly: ["Gelatina", { frames: steps(
        "scale(.5)", "scale(1.12, .88)", "scale(.94, 1.06)", "none") }],
    rocket: ["Cohete", { frames: steps(
        "translateY(180px) scale(.7, 1.3)", "translateY(-30px) scale(.95, 1.05)", "none") }],
    coin: ["Moneda giratoria", { frames: move("perspective(900px) rotateY(-360deg) scale(.5)") }],
    deal: ["Carta repartida", { frames: move("translate(-160px, 100px) rotate(-30deg)"),
        alt: move("translate(160px, 100px) rotate(30deg)") }],
    bounce: ["Rebote", { frames: steps(
        "translateY(-150px)", "translateY(0)", "translateY(-35px)", "none") }],
    glitch: ["Glitch", { frames: steps(
        "translateX(-40px) skewX(20deg)", "translateX(30px) skewX(-15deg)",
        "translateX(-15px) skewX(8deg)", "none"), easing: "steps(12)" }],
    pop: ["Burbuja", { frames: steps("scale(0)", "scale(1.15)", "scale(.95)", "none") }],
    none: ["Sin efecto", null]
};

const CARD_SELECTOR = [
    ".surface-card", ".timeline-item", ".portrait-composition",
    ".contact-copy", ".section-heading"
].map(s => `.page-content ${s}`).join(",");

document.querySelectorAll(".reveal").forEach(el => el.classList.remove("reveal"));

const items = [
    ...[...document.querySelectorAll(".page-content > section:not(.hero)")]
        .map(el => ({ el, isSection: true })),
    ...[...document.querySelectorAll(CARD_SELECTOR)]
        .filter(el => !el.parentElement.closest(CARD_SELECTOR))
        .map((el, index) => ({ el, index, isSection: false }))
];

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let frame = 0;

// Posición real del elemento, sin contar los movimientos de la animación
function docTop(el) {
    let y = 0;
    for (; el; el = el.offsetParent) y += el.offsetTop;
    return y;
}

function progressOf({ el, isSection, range: time }) {
    const vh = window.innerHeight;
    const maxScroll = document.documentElement.scrollHeight - vh;
    const range = vh * time;
    const column = Math.max(0, Math.min(2, Math.floor(el.offsetLeft / window.innerWidth * 3)));
    const delay = isSection ? 0 : vh * (0.15 + column * 0.08);
    const end = Math.min(docTop(el) - vh + delay + range, maxScroll);
    return Math.max(0, Math.min(1, (window.scrollY - end + range) / range));
}

function clearAnimation(item) {
    item.animation?.cancel();
    item.animation = null;
    item.el.style.mask = "";
}

function render(item) {
    const effect = item.effect;
    if (!effect || item.current >= 1) return clearAnimation(item);

    if (!item.animation) {
        if (effect.mask) item.el.style.mask = effect.mask;
        const frames = effect.alt && item.index % 2 ? effect.alt : effect.frames;
        item.animation = item.el.animate(frames, {
            duration: 1000,
            easing: effect.easing || "ease-out",
            fill: "both"
        });
        item.animation.pause();
    }
    item.animation.currentTime = item.current * 1000;
}

function tick() {
    frame = 0;
    let moving = false;
    items.forEach(item => {
        const target = progressOf(item);
        item.current += (target - item.current) * 0.12; // suavizado
        if (Math.abs(target - item.current) < 0.003) item.current = target;
        else moving = true;
        render(item);
    });
    if (moving) requestTick();
}

function requestTick() {
    if (!frame) frame = requestAnimationFrame(tick);
}

function configureAnimations() {
    items.forEach(item => {
        clearAnimation(item);
        const effects = item.isSection ? sectionEffects : cardEffects;
        const key = item.isSection ? html.dataset.sectionAnimation : html.dataset.cardAnimation;
        item.effect = motionPreference.matches ? null : effects[key][1];
        item.range = TIEMPO[key] ?? TIEMPO[item.isSection ? "secciones" : "tarjetas"];
        item.current = progressOf(item);
        render(item);
    });
}

function setupSelect(select, effects, key, fallback) {
    let saved;
    try { saved = localStorage.getItem(key); } catch (e) {}
    const value = effects[saved] ? saved : fallback;
    html.setAttribute(`data-${key}`, value);
    if (!select) return;
    select.replaceChildren(...Object.entries(effects).map(([v, [label]]) => new Option(label, v)));
    select.value = value;
    select.addEventListener("change", () => {
        html.setAttribute(`data-${key}`, select.value);
        try { localStorage.setItem(key, select.value); } catch (e) {}
        configureAnimations();
    });
}

setupSelect(sectionSelect, sectionEffects, "section-animation", "stripes");
setupSelect(cardSelect, cardEffects, "card-animation", "rise");
configureAnimations();
window.addEventListener("scroll", requestTick, { passive: true });
window.addEventListener("resize", requestTick);
window.addEventListener("load", requestTick);
motionPreference.addEventListener?.("change", configureAnimations);

// ========================================
// 12. ENCABEZADO FIJO CON ESTADO AL DESPLAZARSE
// ========================================

const siteHeader = document.querySelector(".site-header");

function updateHeaderScroll() {
    if (!siteHeader) return;

    siteHeader.classList.toggle(
        "is-scrolled",
        window.scrollY > 40
    );
}

window.addEventListener("scroll", updateHeaderScroll, {
    passive: true
});

updateHeaderScroll();


// ========================================
// 7. PANEL DE ADMINISTRACIÓN
// ========================================

const adminTabs = document.querySelectorAll("[data-admin-tab]");
const adminPanels = document.querySelectorAll("[data-admin-panel]");
const adminSearch = document.querySelector("#admin-search");
const adminResultsCount = document.querySelector("#admin-results-count");

if (adminTabs.length > 0 && adminPanels.length > 0) {

    function activateAdminTab(tabName) {
        const selectedTab = document.querySelector(
            `[data-admin-tab="${tabName}"]`
        );

        const selectedPanel = document.querySelector(
            `[data-admin-panel="${tabName}"]`
        );

        if (!selectedTab || !selectedPanel) {
            return;
        }

        adminTabs.forEach((tab) => {
            const isActive = tab === selectedTab;

            tab.classList.toggle("is-active", isActive);
            tab.setAttribute("aria-selected", String(isActive));
            tab.tabIndex = isActive ? 0 : -1;
        });

        adminPanels.forEach((panel) => {
            panel.hidden = panel !== selectedPanel;
        });

        if (adminSearch) {
            adminSearch.value = "";
        }

        filterAdminRecords();

        // Permite conservar la pestaña seleccionada en la URL.
        history.replaceState(null, "", `#${tabName}`);
    }

    function filterAdminRecords() {
        const activePanel = document.querySelector(
            "[data-admin-panel]:not([hidden])"
        );

        if (!activePanel) {
            return;
        }

        const query = adminSearch
            ? adminSearch.value.trim().toLowerCase()
            : "";

        const records = activePanel.querySelectorAll("[data-search-item]");
        const noResults = activePanel.querySelector(".admin-no-results");

        let visibleCount = 0;

        records.forEach((record) => {
            const searchableText = (
                record.dataset.search || record.textContent
            ).toLowerCase();

            const matches = searchableText.includes(query);

            record.hidden = !matches;

            if (matches) {
                visibleCount++;
            }
        });

        if (adminResultsCount) {
            adminResultsCount.textContent =
                `${visibleCount} ${
                    visibleCount === 1 ? "registro encontrado" : "registros encontrados"
                }`;
        }

        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }
    }

    adminTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            activateAdminTab(tab.dataset.adminTab);
        });

        tab.addEventListener("keydown", (event) => {
            const currentIndex = Array.from(adminTabs).indexOf(tab);

            let nextIndex = currentIndex;

            if (event.key === "ArrowRight") {
                nextIndex = (currentIndex + 1) % adminTabs.length;
            } else if (event.key === "ArrowLeft") {
                nextIndex =
                    (currentIndex - 1 + adminTabs.length) % adminTabs.length;
            } else {
                return;
            }

            event.preventDefault();

            const nextTab = adminTabs[nextIndex];

            activateAdminTab(nextTab.dataset.adminTab);
            nextTab.focus();
        });
    });

    if (adminSearch) {
        adminSearch.addEventListener("input", filterAdminRecords);
    }

    // Recuperar la pestaña indicada en la URL, si existe.
    const requestedTab = window.location.hash.replace("#", "");

    const validTab = Array.from(adminTabs).some(
        (tab) => tab.dataset.adminTab === requestedTab
    );

    if (validTab) {
        activateAdminTab(requestedTab);
    } else {
        filterAdminRecords();
    }
}
// ========================================
// EFECTO INTERACTIVO DE LA PORTADA
// ========================================
(() => {
    const hero = document.querySelector(".hero-banner");
    const canvas = hero?.querySelector(".hero-fx");
    if (!canvas) return;

    hero.prepend(canvas); // lo saca a la portada completa

    // AJUSTES
    const RADIUS = 70;   // tamaño del revelado
    const LIFE = 1400;    // duración de la estela (ms)

    const ctx = canvas.getContext("2d");
    const layer = document.createElement("canvas");
    const enabled = window.matchMedia(
        "(hover: hover) and (pointer: fine) and (min-width: 761px) and (prefers-reduced-motion: no-preference)"
    );

    // Usa la MISMA imagen del fondo CSS, para que coincidan
    const image = new Image();
    const match = getComputedStyle(hero).backgroundImage.match(/url\(["']?(.*?)["']?\)/);
    image.onload = () => build();
    if (match) image.src = match[1];

    let width = 0, height = 0, frame = 0, timer = 0;
    let particles = [], trail = [], colors = [];
    let mouse = null, last = null;

    // Pincel granulado
    const brush = document.createElement("canvas");
    brush.width = brush.height = RADIUS * 2;
    const b = brush.getContext("2d");
    const core = b.createRadialGradient(RADIUS, RADIUS, 0, RADIUS, RADIUS, RADIUS * 0.75);
    core.addColorStop(0, "#000");
    core.addColorStop(0.55, "#000");
    core.addColorStop(1, "transparent");
    b.fillStyle = core;
    b.fillRect(0, 0, RADIUS * 2, RADIUS * 2);
    b.fillStyle = "#000";
    for (let i = 0; i < 2800; i++) {
        const angle = Math.random() * Math.PI * 2;
        const r = RADIUS * (0.4 + Math.random() * 0.58);
        const size = Math.random() * 3 * (1 - r / RADIUS) + 1;
        b.fillRect(RADIUS + Math.cos(angle) * r, RADIUS + Math.sin(angle) * r, size, size);
    }

    function build() {
        width = hero.clientWidth;
        height = hero.clientHeight;
        if (!width || !height || !image.complete || !image.naturalWidth) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const list = html.style.getPropertyValue("--multi-list");
        colors = list
            ? list.split(",").slice(0, -1).map((c) => c.trim())
            : ["--fx1", "--fx2"].map((v) => html.style.getPropertyValue(v));

        // Igual que "background: center / cover"
        const source = document.createElement("canvas");
        source.width = width;
        source.height = height;
        const s = source.getContext("2d", { willReadFrequently: true });
        const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
        const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
        s.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
        const pixels = s.getImageData(0, 0, width, height).data;

        const gray = new Float32Array(width * height);
        for (let i = 0; i < gray.length; i++) {
            gray[i] = pixels[i * 4] * 0.3 + pixels[i * 4 + 1] * 0.59 + pixels[i * 4 + 2] * 0.11;
        }

        // Detección de bordes
        const edges = s.createImageData(width, height);
        particles = [];
        for (let y = 1; y < height - 1; y++) {
            for (let x = 1; x < width - 1; x++) {
                const i = y * width + x;
                const gx = gray[i - width + 1] + 2 * gray[i + 1] + gray[i + width + 1]
                         - gray[i - width - 1] - 2 * gray[i - 1] - gray[i + width - 1];
                const gy = gray[i + width - 1] + 2 * gray[i + width] + gray[i + width + 1]
                         - gray[i - width - 1] - 2 * gray[i - width] - gray[i - width + 1];
                const power = Math.abs(gx) + Math.abs(gy);

                edges.data.set([255, 255, 255, Math.min(255, power * 2)], i * 4);

                if ((x % 5 === 0 && y % 5 === 0 && power > 90) || (x % 16 === 0 && y % 16 === 0)) {
                    particles.push({ x, y, ox: 0, oy: 0, color: Math.floor((x / width) * colors.length) });
                }
            }
        }
        particles.sort((p, q) => p.color - q.color);
        s.putImageData(edges, 0, 0);

        const gradient = s.createLinearGradient(0, 0, width, 0);
        colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color));
        s.globalCompositeOperation = "source-in";
        s.fillStyle = gradient;
        s.fillRect(0, 0, width, height);

        layer.width = width;
        layer.height = height;
        const l = layer.getContext("2d");
        l.fillStyle = "rgba(7, 9, 20, 0.94)";
        l.fillRect(0, 0, width, height);

        // Tinte y trama para que también se note en el cielo
        l.globalAlpha = 0.2;
        l.fillStyle = gradient;
        l.fillRect(0, 0, width, height);
        l.globalAlpha = 1;
        l.fillStyle = "rgba(255, 255, 255, 0.4)";
        for (let y = 0; y < height; y += 10) {
            for (let x = 0; x < width; x += 10) l.fillRect(x, y, 1.6, 1.6);
        }
        l.drawImage(source, 0, 0);
    }

    // Punta exacta del cursor, relativa al canvas
    function getPoint() {
        const box = canvas.getBoundingClientRect();
        const x = (mouse.x - box.left) * (width / box.width);
        const y = (mouse.y - box.top) * (height / box.height);
        const inside = x >= 0 && y >= 0 && x <= width && y <= height;
        return inside ? { x, y } : null;
    }

    function stamp(point, strength) {
        const size = RADIUS * 2 * (0.45 + 0.55 * strength);
        ctx.save();
        ctx.globalAlpha = strength;
        ctx.translate(point.x, point.y);
        ctx.rotate(point.angle || 0);
        ctx.drawImage(brush, -size / 2, -size / 2, size, size);
        ctx.restore();
    }

    function draw(now) {
        frame = 0;
        if (hero.clientWidth !== width || hero.clientHeight !== height) build();
        ctx.clearRect(0, 0, width, height);

        const point = mouse ? getPoint() : null;
        if (!point) last = null;

        if (point) {
            const from = last || point;
            const steps = Math.floor(Math.hypot(point.x - from.x, point.y - from.y) / 18);
            for (let i = 1; i <= steps; i++) {
                trail.push({
                    x: from.x + (point.x - from.x) * (i / steps),
                    y: from.y + (point.y - from.y) * (i / steps),
                    angle: Math.random() * 6.28,
                    t: now
                });
            }
            if (steps || !last) last = point;
        }

        trail = trail.filter((p) => now - p.t < LIFE);
        trail.forEach((p) => stamp(p, Math.max(0, 1 - (now - p.t) / LIFE)));
        if (point) stamp(point, 1);

        ctx.globalCompositeOperation = "source-in";
        ctx.drawImage(layer, 0, 0, width, height);
        ctx.globalCompositeOperation = "source-over";

        // Partículas que se desarman
        let moving = false, current = -1;
        for (const p of particles) {
            let tx = 0, ty = 0, near = false;

            if (point) {
                const dx = p.x - point.x, dy = p.y - point.y;
                const distance = Math.hypot(dx, dy) || 1;
                if (distance < RADIUS * 0.7) {
                    const force = 1 - distance / (RADIUS * 0.7);
                    tx = (dx / distance) * force * 40 + (Math.random() - 0.5) * force * 14;
                    ty = (dy / distance) * force * 40 + (Math.random() - 0.5) * force * 14;
                    near = true;
                }
            }

            p.ox += (tx - p.ox) * 0.1;
            p.oy += (ty - p.oy) * 0.1;
            const displaced = Math.abs(p.ox) + Math.abs(p.oy) > 0.6;
            if (displaced) moving = true;
            if (!near && !displaced) continue;

            if (p.color !== current) {
                current = p.color;
                ctx.fillStyle = colors[current];
            }
            ctx.fillRect(p.x + p.ox - 1, p.y + p.oy - 1, 2.4, 2.4);
        }

        if (point || trail.length || moving) frame = requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, width, height);
    }

    // Se escucha en toda la ventana para que el navbar no corte el efecto
    window.addEventListener("pointermove", (event) => {
        if (!enabled.matches || event.pointerType === "touch") return;
        mouse = { x: event.clientX, y: event.clientY };
        if (!frame) frame = requestAnimationFrame(draw);
    }, { passive: true });

    html.addEventListener("pointerleave", () => { mouse = last = null; });
    window.addEventListener("load", build);

    new ResizeObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(build, 150);
    }).observe(hero);

    new MutationObserver(build).observe(html, { attributes: true, attributeFilter: ["data-palette"] });
})();

// ===== CARRUSEL, STACK Y PROCESO =====
(() => {
    const track = document.querySelector(".project-carousel");
    document.querySelectorAll("[data-slide]").forEach((button) => {
        button.addEventListener("click", () => {
            track?.scrollBy({ left: Number(button.dataset.slide) * track.clientWidth, behavior: "smooth" });
        });
    });

    const result = document.querySelector("#stack-result");
    const skills = document.querySelectorAll("[data-skill]");
    skills.forEach((button) => {
        button.addEventListener("click", () => {
            const name = button.dataset.skill;
            const found = [...document.querySelectorAll("[data-tech]")]
                .filter((card) => card.dataset.tech.split(",").includes(name.toLowerCase()))
                .map((card) => card.dataset.title);
            skills.forEach((b) => b.classList.toggle("is-selected", b === button));
            result.textContent = found.length
                ? `${name}: ${found.join(", ")}`
                : `${name}: aún no está en mis proyectos destacados.`;
        });
    });

    const process = document.querySelector(".process");
    if (!process) return;
    const update = () => {
        const box = process.getBoundingClientRect();
        const progress = (window.innerHeight * 0.85 - box.top) / (box.height + window.innerHeight * 0.25);
        process.style.setProperty("--progress-line", Math.max(0, Math.min(1, progress)));
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
})();