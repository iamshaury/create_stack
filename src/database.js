const execa = require("execa");
const fs = require("fs-extra");
const path = require("path");

/**
 * Setup database drivers / ORMs.
 */
async function setupDatabase(database, orm, packageManager, spinner) {
    const install = packageManager === "npm" ? "install" : "add";

    if (database === "MongoDB" && orm === "Mongoose") {
        await execa(packageManager, [install, "mongoose"], { stdio: "pipe" });
    }

    if (database === "PostgreSQL" && orm === "Prisma") {
        await execa(packageManager, [install, "@prisma/client"], { stdio: "pipe" });
        await execa(packageManager, [install, "-D", "prisma"], { stdio: "pipe" });
        await execa("npx", ["prisma", "init", "--datasource-provider", "postgresql"], { stdio: "pipe" });
    }

    if (database === "PostgreSQL" && orm === "Drizzle") {
        await execa(packageManager, [install, "drizzle-orm", "pg"], { stdio: "pipe" });
        await execa(packageManager, [install, "-D", "drizzle-kit", "@types/pg"], { stdio: "pipe" });
        // Create a basic drizzle config
        const drizzleConfig = `/** @type {import("drizzle-kit").Config} */
module.exports = {
    schema: "./src/db/schema.js",
    out: "./drizzle",
    driver: "pg",
    dbCredentials: {
        connectionString: process.env.DATABASE_URL || "postgresql://localhost:5432/mydb",
    },
};
`;
        await fs.writeFile(path.join(process.cwd(), "drizzle.config.js"), drizzleConfig);

        // Create a starter schema
        const schemaDir = path.join(process.cwd(), "src", "db");
        await fs.ensureDir(schemaDir);
        await fs.writeFile(
            path.join(schemaDir, "schema.js"),
            `const { pgTable, serial, text, timestamp } = require("drizzle-orm/pg-core");\n\nconst users = pgTable("users", {\n    id: serial("id").primaryKey(),\n    name: text("name").notNull(),\n    email: text("email").notNull().unique(),\n    createdAt: timestamp("created_at").defaultNow(),\n});\n\nmodule.exports = { users };\n`
        );
    }

    if (database === "SQLite" && orm === "Prisma") {
        await execa(packageManager, [install, "@prisma/client"], { stdio: "pipe" });
        await execa(packageManager, [install, "-D", "prisma"], { stdio: "pipe" });
        await execa("npx", ["prisma", "init", "--datasource-provider", "sqlite"], { stdio: "pipe" });
    }

    if (database === "SQLite" && orm === "better-sqlite3") {
        await execa(packageManager, [install, "better-sqlite3"], { stdio: "pipe" });
    }
}

/**
 * Setup Redis caching layer.
 */
async function setupRedis(packageManager) {
    const install = packageManager === "npm" ? "install" : "add";
    await execa(packageManager, [install, "ioredis"], { stdio: "pipe" });

    // Create a redis helper
    const utilDir = path.join(process.cwd(), "src", "lib");
    await fs.ensureDir(utilDir);
    await fs.writeFile(
        path.join(utilDir, "redis.js"),
        `const Redis = require("ioredis");\n\nconst redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");\n\nredis.on("connect", () => console.log("⚡ Redis connected"));\nredis.on("error", (err) => console.error("Redis error:", err));\n\nmodule.exports = redis;\n`
    );
}

module.exports = { setupDatabase, setupRedis };
