/*
 * kiiiskTV — трофеи и победы игроков
 *
 * Важно:
 * - Все Kiiisk Duo Cup 1–5 используют один и тот же трофей серии.
 * - Все турниры серии Kiiisk Wingman используют один и тот же трофей.
 * - Для отдельного турнира можно указать image, если когда-нибудь понадобится
 *   уникальный кубок только для него.
 */

window.KIIISK_TROPHIES = {

    kwc: {
        name: "Kiiisk Winter Cup 2026",
        series: "Kiiisk Winter Cup",
        image: "../Image/Trophies/kiiiskwinter.png",
        date: "5-6 Декабря 2026",
        href: "../tournament-kiiisk-7.html"

    },
    
    ksc: {
        name: "Kiiisk School Cup 2026",
        series: "Kiiisk School Cup",
        image: "../Image/Trophies/kiiisk-school-cup-2026.png?v=2",
        date: "1-2 Ноября 2026",
        href: "../tournament-kiiisk-trio.html"

    },

    kfc: {
        name: "Kiiisk Fall Cup 2026",
        series: "Kiiisk Fall Cup",
        image: "../Image/Trophies/kiskfall.png",
        date: "26–27 Сентября 2026",
        href: "../tournament-kiiisk-6.html"

    },
    kdc1: {
        name: "Kiiisk Duo Cup 1",
        series: "Kiiisk Duo Cup",
        image: "../Image/Trophies/KiiiskDuoCup.png",
        date: "10–11 мая 2026",
        href: "../tournament-kiiisk-1.html"
    },
    kdc2: {
        name: "Kiiisk Duo Cup 2",
        series: "Kiiisk Duo Cup",
        image: "../Image/Trophies/KiiiskDuoCup.png",
        date: "13–14 июня 2026",
        href: "../tournament-kiiisk-2.html"
    },
    kdc3: {
        name: "Kiiisk Duo Cup 3",
        series: "Kiiisk Duo Cup",
        image: "../Image/Trophies/KiiiskDuoCup.png",
        date: "4–5 июля 2026",
        href: "../tournament-kiiisk-3.html"
    },
    kdc4: {
        name: "Kiiisk Duo Cup 4",
        series: "Kiiisk Duo Cup",
        image: "../Image/Trophies/KiiiskDuoCup.png",
        date: "8–9 августа 2026",
        href: "../tournament-kiiisk-4.html"
    },
    kdc5: {
        name: "Kiiisk Duo Cup 5",
        series: "Kiiisk Duo Cup",
        image: "../Image/Trophies/KiiiskDuoCup.png",
        date: "29–30 августа 2026",
        href: "../tournament-kiiisk-5.html"
    },

    wingman20: {
        name: "Kiiisk Wingman 2.0",
        series: "Kiiisk Wingman",
        image: "../Image/Trophies/KiiiskWingman.png",
        date: "2–5 октября 2024",
        href: "../KiiiskWingman2-0.html"
    },
    wingman21: {
        name: "Kiiisk Wingman 2.1",
        series: "Kiiisk Wingman",
        image: "../Image/Trophies/KiiiskWingman.png",
        date: "14–17 ноября 2024",
        href: "../KiiiskWingman2-1.html"
    },
    wingmanS2: {
        name: "Kiiisk Wingman S2",
        series: "Kiiisk Wingman",
        image: "../Image/Trophies/KiiiskWingman.png",
        date: "14–15 мая 2024",
        href: "../KiiiskWingman-S2.html"
    },
    wingman: {
        name: "Kiiisk Wingman",
        series: "Kiiisk Wingman",
        image: "../Image/Trophies/KiiiskWingman.png",
        date: "",
        href: ""
    },

    solo: {
        name: "Kiiisk Solo",
        series: "Kiiisk Solo",
        image: "../Image/Trophies/KiiiskSolo.png",
        date: "12–14 апреля 2024",
        href: "../kiiisk-solo.html"
    },
    trio: {
        name: "Kiiisk Trio",
        series: "Kiiisk Trio",
        image: "../Image/Trophies/KiiiskTrio.png",
        date: "",
        href: ""
    },
    fivevfive: {
        name: "Kiiisk 5 vs 5",
        series: "Kiiisk 5 vs 5",
        image: "../Image/Trophies/Kiiisk5v5.png",
        date: "",
        href: ""
    }
};

window.KIIISK_PLAYER_TROPHIES = {
    shitsuren: [
        { id: "kwc", team: "Династия" },
        { id: "ksc", team: "Perf Team" },
    ],

    Chistoobatya: [{ id: "kdc5", team: "Porno" }],
    
    Demon: [
        { id: "kdc4", team: "Kup3r" },
        { id: "wingmanS2", team: "Мамкины Знахари" }
    ],

    Romie: [ 
        { id: "kfc", team: "Porno" },
             { id: "kdc5", team: "Porno" }],
    
    m1smi13: [
        { id: "kdc2", team: "Lower Members" },
        { id: "wingman", team: "Young Eggs" },
        { id: "fivevfive", team: "Сказка" }
    ],
    n1kson1k: [
        { id: "kdc2", team: "Lower Members" },
        { id: "solo", team: "" },
        { id: "wingman", team: "Young Eggs" },
        { id: "fivevfive", team: "Сказка" }
    ],
    perf: [
        { id: "ksc", team: "Perf Team" },
        { id: "kdc4", team: "Kup3r" },
        { id: "kdc3", team: "Perf Team" },
        { id: "wingman20", team: "Perf Team" } 
    ],
    pinkman: [
        { id: "kwc", team: "Династия" },
        { id: "ksc", team: "Perf Team" },
        { id: "kdc3", team: "Perf Team" },
        { id: "wingman20", team: "Perf Team" }
    ],
};