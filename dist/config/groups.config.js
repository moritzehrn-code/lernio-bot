"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MAX_SELECTIONS = exports.LERN_GROUPS = void 0;
exports.LERN_GROUPS = [
    {
        id: "mathe",
        label: "Mathematik",
        description: "Analysis, Algebra, Stochastik",
        emoji: "📐",
        roleId: process.env.ROLE_MATHE ?? "",
    },
    {
        id: "informatik",
        label: "Informatik",
        description: "Programmieren, Algorithmen, IT",
        emoji: "💻",
        roleId: process.env.ROLE_INFORMATIK ?? "",
    },
    {
        id: "englisch",
        label: "Englisch",
        description: "Vokabeln, Grammar, Writing",
        emoji: "🇬🇧",
        roleId: process.env.ROLE_ENGLISCH ?? "",
    },
    {
        id: "physik",
        label: "Physik",
        description: "Mechanik, Elektrik, Optik",
        emoji: "⚛️",
        roleId: process.env.ROLE_PHYSIK ?? "",
    },
    {
        id: "chemie",
        label: "Chemie",
        description: "Organik, Anorganik, Reaktionen",
        emoji: "🧪",
        roleId: process.env.ROLE_CHEMIE ?? "",
    },
    {
        id: "biologie",
        label: "Biologie",
        description: "Genetik, Ökologie, Zellen",
        emoji: "🧬",
        roleId: process.env.ROLE_BIOLOGIE ?? "",
    },
    {
        id: "deutsch",
        label: "Deutsch",
        description: "Literatur, Grammatik, Aufsätze",
        emoji: "📖",
        roleId: process.env.ROLE_DEUTSCH ?? "",
    },
    {
        id: "geschichte",
        label: "Geschichte",
        description: "Epochen, Ereignisse, Quellen",
        emoji: "🏛️",
        roleId: process.env.ROLE_GESCHICHTE ?? "",
    },
];
exports.MAX_SELECTIONS = 10;
