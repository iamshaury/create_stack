const execa = require("execa");
const ora = require("ora");
const chalk = require("chalk");
const fs = require("fs-extra");
const path = require("path");
const { setupFrontend } = require("./frontend");
const { setupBackend } = require("./backend");
const { setupDatabase, setupRedis } = require("./database");
const { setupStyling } = require("./styling");

module.exports = async (answers) => {
    const {
        project,
        frontend,
        style,
        backend,
        database,
        orm,
        redis,
        packageManager,
        extras = [],
    } = answers;

    // Count total steps
    let totalSteps = 1; // .env
    if (frontend !== "None") totalSteps++;
    if (frontend === "React" || frontend === "Vue") totalSteps++;
    if (style && style !== "None") totalSteps++;
    if (backend && backend !== "None") totalSteps++;
    if (database && database !== "None") totalSteps++;
    if (redis) totalSteps++;
    if (extras.includes("tRPC")) totalSteps++;
    if (extras.includes("NextAuth")) totalSteps++;
    let currentStep = 0;

    const spinner = ora({ spinner: "dots", color: "magenta" }).start();

    const targetDir = path.resolve(process.cwd(), project);

    const label = (text) => {
        currentStep++;
        return chalk.dim(`  [${currentStep}/${totalSteps}]`) + ` ${text}`;
    };

    const done = (text) => {
        spinner.stopAndPersist({ symbol: chalk.green("  +"), text: chalk.dim(text) });
        spinner.start();
    };

    try {
        // Verify package manager
        spinner.text = chalk.dim("  Checking environment...");
        try {
            await execa(packageManager, ["--version"]);
        } catch (e) {
            spinner.fail(chalk.red(`  '${packageManager}' not found.`));
            process.exit(1);
        }

        // Directory guard
        if (await fs.pathExists(targetDir)) {
            spinner.fail(chalk.red(`  Directory '${project}' already exists.`));
            process.exit(1);
        }

        // Frontend
        if (frontend !== "None") {
            spinner.text = label(`Scaffolding ${frontend}`);
            await setupFrontend(project, frontend, packageManager, spinner);
            done(`${frontend} scaffolded`);
        } else {
            await fs.ensureDir(targetDir);
        }

        process.chdir(targetDir);

        // Base deps (Vite projects)
        if (frontend === "React" || frontend === "Vue") {
            spinner.text = label("Installing dependencies");
            await execa(packageManager, ["install"], { stdio: "pipe" });
            done("Dependencies installed");
        }

        // Styling
        if (style && style !== "None") {
            spinner.text = label(`Configuring ${style}`);
            await setupStyling(style, frontend, packageManager, spinner);
            done(`${style} configured`);
        }

        // Backend
        if (backend && backend !== "None") {
            spinner.text = label(`Setting up ${backend}`);
            await setupBackend(backend, packageManager, spinner);
            done(`${backend} ready`);
        }

        // Database
        if (database && database !== "None") {
            const dbLabel = orm ? `${database} + ${orm}` : database;
            spinner.text = label(`Setting up ${dbLabel}`);
            await setupDatabase(database, orm, packageManager, spinner);
            done(`${dbLabel} configured`);
        }

        // Redis
        if (redis) {
            spinner.text = label("Setting up Redis");
            await setupRedis(packageManager);
            done("Redis configured");
        }

        // T3 extras
        if (extras.includes("tRPC")) {
            spinner.text = label("Installing tRPC");
            const install = packageManager === "npm" ? "install" : "add";
            await execa(packageManager, [install, "@trpc/server", "@trpc/client", "@trpc/react-query", "@trpc/next", "@tanstack/react-query", "zod"], { stdio: "pipe" });
            done("tRPC installed");
        }

        if (extras.includes("NextAuth")) {
            spinner.text = label("Installing NextAuth");
            const install = packageManager === "npm" ? "install" : "add";
            await execa(packageManager, [install, "next-auth"], { stdio: "pipe" });
            done("NextAuth installed");
        }

        // .env
        spinner.text = label("Generating .env");
        let envContent = "PORT=5000\n";
        if (database === "MongoDB") envContent += "MONGO_URI=mongodb://localhost:27017/my-app\n";
        if (database === "PostgreSQL") envContent += "DATABASE_URL=postgresql://user:password@localhost:5432/mydb\n";
        if (database === "SQLite" && orm === "Prisma") envContent += 'DATABASE_URL="file:./dev.db"\n';
        if (redis) envContent += "REDIS_URL=redis://localhost:6379\n";
        if (extras.includes("NextAuth")) envContent += "NEXTAUTH_SECRET=your-secret-here\nNEXTAUTH_URL=http://localhost:3000\n";
        await fs.writeFile(".env", envContent);
        done(".env generated");

        spinner.stop();
    } catch (error) {
        spinner.fail(chalk.red("  Failed to initialize project."));
        throw error;
    }
};
