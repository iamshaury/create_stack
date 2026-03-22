const chalk = require("chalk");

const dim = chalk.dim;
const white = chalk.white.bold;

/**
 * Preset stack definitions.
 */
const PRESETS = {
    T3: {
        label: white("T3 Stack") + dim("       Next.js + tRPC + Prisma + NextAuth + Tailwind"),
        short: "T3 Stack",
        config: {
            frontend: "Next",
            style: "Tailwind",
            backend: "None",
            database: "PostgreSQL",
            orm: "Prisma",
            redis: false,
            extras: ["tRPC", "NextAuth"],
        },
    },
    MERN: {
        label: white("MERN Stack") + dim("     MongoDB + Express + React + Tailwind"),
        short: "MERN Stack",
        config: {
            frontend: "React",
            style: "Tailwind",
            backend: "Express",
            database: "MongoDB",
            orm: "Mongoose",
            redis: false,
            extras: [],
        },
    },
    PERN: {
        label: white("PERN Stack") + dim("     PostgreSQL + Express + React + Prisma + Tailwind"),
        short: "PERN Stack",
        config: {
            frontend: "React",
            style: "Tailwind",
            backend: "Express",
            database: "PostgreSQL",
            orm: "Prisma",
            redis: false,
            extras: [],
        },
    },
    MEVN: {
        label: white("MEVN Stack") + dim("     MongoDB + Express + Vue.js + Tailwind"),
        short: "MEVN Stack",
        config: {
            frontend: "Vue",
            style: "Tailwind",
            backend: "Express",
            database: "MongoDB",
            orm: "Mongoose",
            redis: false,
            extras: [],
        },
    },
};

module.exports = { PRESETS };
