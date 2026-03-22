const execa = require("execa");

/**
 * Scaffold the frontend project.
 */
async function setupFrontend(project, framework, packageManager, spinner) {
    if (framework === "React") {
        const args =
            packageManager === "npm"
                ? ["create", "vite@latest", project, "--", "--template", "react"]
                : ["create", "vite@latest", project, "--template", "react"];
        await execa(packageManager, args, { stdio: "pipe" });
    }

    if (framework === "Next") {
        await execa(
            "npx",
            [
                "create-next-app@latest",
                project,
                "--js",
                "--eslint",
                "--no-src-dir",
                "--no-app",
                "--import-alias",
                "@/*",
                "--no-tailwind",
            ],
            { stdio: "pipe" }
        );
    }

    if (framework === "Vue") {
        const args =
            packageManager === "npm"
                ? ["create", "vite@latest", project, "--", "--template", "vue"]
                : ["create", "vite@latest", project, "--template", "vue"];
        await execa(packageManager, args, { stdio: "pipe" });
    }

    if (framework === "Nuxt") {
        await execa(
            "npx",
            ["nuxi@latest", "init", project, "--no-install"],
            { stdio: "pipe" }
        );
    }

    if (framework === "SvelteKit") {
        await execa(
            "npx",
            ["sv", "create", project, "--template", "minimal", "--no-install"],
            { stdio: "pipe" }
        );
    }
}

module.exports = { setupFrontend };
