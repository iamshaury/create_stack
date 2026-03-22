const execa = require("execa");
const fs = require("fs-extra");
const path = require("path");

/**
 * Setup backend framework.
 * For Express/Fastify/Hono: install package + create a boilerplate server.js.
 * For NestJS: scaffold into a `server/` subdirectory.
 */
async function setupBackend(framework, packageManager, spinner) {
    const install = packageManager === "npm" ? "install" : "add";

    if (framework === "Express") {
        await execa(packageManager, [install, "express", "cors", "dotenv"], { stdio: "pipe" });
        await createServerFile("express");
    }

    if (framework === "Fastify") {
        await execa(packageManager, [install, "fastify", "@fastify/cors", "dotenv"], { stdio: "pipe" });
        await createServerFile("fastify");
    }

    if (framework === "Hono") {
        await execa(packageManager, [install, "hono", "@hono/node-server", "dotenv"], { stdio: "pipe" });
        await createServerFile("hono");
    }

    if (framework === "NestJS") {
        await execa(
            "npx",
            ["@nestjs/cli@latest", "new", "server", "--skip-git", "--package-manager", packageManager],
            { stdio: "pipe" }
        );
    }
}

async function createServerFile(type) {
    const serverDir = path.join(process.cwd(), "server");
    await fs.ensureDir(serverDir);

    let content = "";

    if (type === "express") {
        content = `const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(\`🚀 Express server running on http://localhost:\${PORT}\`);
});
`;
    }

    if (type === "fastify") {
        content = `const fastify = require("fastify")({ logger: true });
const cors = require("@fastify/cors");
require("dotenv").config();

const PORT = process.env.PORT || 5000;

fastify.register(cors);

fastify.get("/api/health", async (request, reply) => {
    return { status: "ok", timestamp: new Date().toISOString() };
});

const start = async () => {
    try {
        await fastify.listen({ port: PORT });
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

start();
`;
    }

    if (type === "hono") {
        content = `const { Hono } = require("hono");
const { serve } = require("@hono/node-server");
require("dotenv").config();

const app = new Hono();
const PORT = process.env.PORT || 5000;

app.get("/api/health", (c) => {
    return c.json({ status: "ok", timestamp: new Date().toISOString() });
});

console.log(\`🚀 Hono server running on http://localhost:\${PORT}\`);
serve({ fetch: app.fetch, port: PORT });
`;
    }

    await fs.writeFile(path.join(serverDir, "index.js"), content);
}

module.exports = { setupBackend };
