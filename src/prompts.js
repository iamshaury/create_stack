const inquirer = require("inquirer");
const chalk = require("chalk");
const { PRESETS } = require("./presets");

const dim = chalk.dim;
const cyan = chalk.cyan;
const white = chalk.white.bold;

const projectNamePrompt = {
    type: "input",
    name: "project",
    message: "Project name",
    default: "my-app",
    prefix: cyan("  >"),
    filter: (input) => input.trim(),
    validate: (input) => {
        if (!input || input.length === 0) return "Project name cannot be empty.";
        if (input.startsWith(".")) return "Project name cannot start with a dot.";
        if (/\.\.|[\/\\]/.test(input)) return "Invalid characters in project name.";
        if (input.length > 214) return "Project name is too long (max 214 characters).";
        if (/^([A-Za-z\-\_\d])+$/.test(input)) return true;
        return "Only letters, numbers, underscores and hyphens allowed.";
    },
};

const packageManagerPrompt = {
    type: "list",
    name: "packageManager",
    message: "Package manager",
    prefix: cyan("  >"),
    choices: [
        { name: "npm", value: "npm" },
        { name: "yarn", value: "yarn" },
        { name: "pnpm", value: "pnpm" },
    ],
};

module.exports = async () => {
    const { mode } = await inquirer.prompt([
        {
            type: "list",
            name: "mode",
            message: chalk.white("How do you want to start?"),
            prefix: cyan("  >"),
            choices: [
                {
                    name: white("Preset") + dim("          T3 / MERN / PERN / MEVN"),
                    value: "preset",
                    short: "Preset",
                },
                {
                    name: white("Custom") + dim("          Pick each layer"),
                    value: "custom",
                    short: "Custom",
                },
            ],
        },
    ]);

    if (mode === "preset") {
        return askPreset();
    } else {
        return askCustom();
    }
};

async function askPreset() {
    const answers = await inquirer.prompt([
        projectNamePrompt,
        {
            type: "list",
            name: "preset",
            message: "Select preset",
            prefix: cyan("  >"),
            choices: Object.entries(PRESETS).map(([key, val]) => ({
                name: val.label,
                value: key,
                short: val.short,
            })),
        },
        packageManagerPrompt,
    ]);

    const presetConfig = PRESETS[answers.preset].config;
    return {
        mode: "preset",
        project: answers.project,
        packageManager: answers.packageManager,
        presetName: answers.preset,
        ...presetConfig,
    };
}

async function askCustom() {
    const answers = await inquirer.prompt([
        projectNamePrompt,
        {
            type: "list",
            name: "frontend",
            message: "Frontend",
            prefix: cyan("  >"),
            choices: [
                { name: white("React") + dim("        Vite"), value: "React", short: "React" },
                { name: white("Next.js") + dim("      App Router"), value: "Next", short: "Next.js" },
                { name: white("Vue.js") + dim("       Vite"), value: "Vue", short: "Vue.js" },
                { name: white("Nuxt.js") + dim("      Full-stack Vue"), value: "Nuxt", short: "Nuxt.js" },
                { name: white("SvelteKit") + dim("    Compiler-based"), value: "SvelteKit", short: "SvelteKit" },
                { name: dim("None"), value: "None" },
            ],
        },
        {
            type: "list",
            name: "style",
            message: "Styling",
            prefix: cyan("  >"),
            choices: (prev) => {
                const base = [
                    { name: white("Tailwind") + dim("     Utility-first CSS"), value: "Tailwind", short: "Tailwind" },
                    { name: white("CSS Modules") + dim("  Scoped CSS"), value: "CSS Modules", short: "CSS Modules" },
                    { name: white("Sass") + dim("         Preprocessor"), value: "Sass", short: "Sass" },
                ];
                if (prev.frontend === "React" || prev.frontend === "Next") {
                    base.push({ name: white("shadcn/ui") + dim("    Tailwind components"), value: "shadcn/ui", short: "shadcn/ui" });
                    base.push({ name: white("Chakra UI") + dim("    Component library"), value: "Chakra UI", short: "Chakra UI" });
                }
                base.push({ name: dim("None"), value: "None" });
                return base;
            },
            when: (answers) => answers.frontend !== "None",
        },
        {
            type: "list",
            name: "backend",
            message: "Backend",
            prefix: cyan("  >"),
            choices: [
                { name: white("Express") + dim("      The classic"), value: "Express", short: "Express" },
                { name: white("Fastify") + dim("      High performance"), value: "Fastify", short: "Fastify" },
                { name: white("Hono") + dim("         Edge-ready"), value: "Hono", short: "Hono" },
                { name: white("NestJS") + dim("       Enterprise"), value: "NestJS", short: "NestJS" },
                { name: dim("None"), value: "None" },
            ],
        },
        {
            type: "list",
            name: "database",
            message: "Database",
            prefix: cyan("  >"),
            choices: [
                { name: white("MongoDB") + dim("      NoSQL"), value: "MongoDB", short: "MongoDB" },
                { name: white("PostgreSQL") + dim("   Relational"), value: "PostgreSQL", short: "PostgreSQL" },
                { name: white("SQLite") + dim("       Local / lightweight"), value: "SQLite", short: "SQLite" },
                { name: dim("None"), value: "None" },
            ],
        },
        {
            type: "list",
            name: "orm",
            message: "ORM / Driver",
            prefix: cyan("  >"),
            choices: (prev) => {
                if (prev.database === "MongoDB") {
                    return [{ name: white("Mongoose") + dim("  ODM"), value: "Mongoose", short: "Mongoose" }];
                }
                if (prev.database === "PostgreSQL") {
                    return [
                        { name: white("Prisma") + dim("    Type-safe ORM"), value: "Prisma", short: "Prisma" },
                        { name: white("Drizzle") + dim("   Lightweight ORM"), value: "Drizzle", short: "Drizzle" },
                    ];
                }
                if (prev.database === "SQLite") {
                    return [
                        { name: white("Prisma") + dim("         Type-safe ORM"), value: "Prisma", short: "Prisma" },
                        { name: white("better-sqlite3") + dim(" Direct driver"), value: "better-sqlite3", short: "better-sqlite3" },
                    ];
                }
                return [];
            },
            when: (answers) => answers.database !== "None",
        },
        {
            type: "confirm",
            name: "redis",
            message: "Add Redis caching?",
            prefix: cyan("  >"),
            default: false,
        },
        packageManagerPrompt,
    ]);

    return {
        mode: "custom",
        ...answers,
        orm: answers.orm || null,
        extras: [],
    };
};
