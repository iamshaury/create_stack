const execa = require("execa");
const fs = require("fs-extra");
const path = require("path");

/**
 * Setup styling for the project.
 * Called from the installer after frontend is scaffolded and we're inside the project dir.
 */
async function setupStyling(style, frontend, packageManager, spinner) {
    const install = packageManager === "npm" ? "install" : "add";

    if (style === "Tailwind") {
        await execa(
            packageManager,
            [install, "-D", "tailwindcss@3", "postcss", "autoprefixer"],
            { stdio: "pipe" }
        );
        await execa("npx", ["tailwindcss@3", "init", "-p"], { stdio: "pipe" });
    }

    if (style === "Sass") {
        await execa(packageManager, [install, "-D", "sass"], { stdio: "pipe" });
    }

    if (style === "CSS Modules") {
        // CSS Modules are built into Vite, Next.js, etc. No extra install needed.
        // Just create an example module file
        const exampleDir = path.join(process.cwd(), "src");
        await fs.ensureDir(exampleDir);
        await fs.writeFile(
            path.join(exampleDir, "example.module.css"),
            `/* CSS Module — import as: import styles from './example.module.css' */\n.container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 1rem;\n}\n`
        );
    }

    if (style === "shadcn/ui") {
        // shadcn/ui requires Tailwind first
        await execa(
            packageManager,
            [install, "-D", "tailwindcss@3", "postcss", "autoprefixer"],
            { stdio: "pipe" }
        );
        await execa("npx", ["tailwindcss@3", "init", "-p"], { stdio: "pipe" });
        // Install shadcn/ui dependencies
        await execa(
            packageManager,
            [install, "tailwind-merge", "clsx", "class-variance-authority", "lucide-react"],
            { stdio: "pipe" }
        );
        await execa(
            packageManager,
            [install, "-D", "@types/node"],
            { stdio: "pipe" }
        );
    }

    if (style === "Chakra UI") {
        await execa(
            packageManager,
            [install, "@chakra-ui/react", "@emotion/react", "@emotion/styled", "framer-motion"],
            { stdio: "pipe" }
        );
    }
}

module.exports = { setupStyling };
