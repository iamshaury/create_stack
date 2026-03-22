#!/usr/bin/env node

const { program } = require("commander");
const prompts = require("../src/prompts");
const installer = require("../src/installer");
const chalk = require("chalk");
const gradient = require("gradient-string");
const boxen = require("boxen");
const pkg = require("../package.json");

// Node version check
const requiredVersion = 14;
const currentVersion = parseInt(process.versions.node.split(".")[0], 10);
if (currentVersion < requiredVersion) {
  console.error(
    chalk.red(`\n  stackzap requires Node.js v${requiredVersion} or higher.`) +
    chalk.red(`\n  Current: v${process.versions.node}\n`)
  );
  process.exit(1);
}

const banner = `
  ███████╗████████╗ █████╗  ██████╗██╗  ██╗███████╗ █████╗ ██████╗ 
  ██╔════╝╚══██╔══╝██╔══██╗██╔════╝██║ ██╔╝╚══███╔╝██╔══██╗██╔══██╗
  ███████╗   ██║   ███████║██║     █████╔╝   ███╔╝ ███████║██████╔╝
  ╚════██║   ██║   ██╔══██║██║     ██╔═██╗  ███╔╝  ██╔══██║██╔═══╝ 
  ███████║   ██║   ██║  ██║╚██████╗██║  ██╗███████╗██║  ██║██║     
  ╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝     
`;

const coolGradient = gradient(["#ff6b6b", "#feca57", "#48dbfb", "#ff9ff3", "#54a0ff"]);

program
  .name("stackzap")
  .description("Scaffold full-stack projects instantly")
  .version(pkg.version);

program
  .command("init")
  .description("Initialize a new project")
  .action(async () => {
    try {
      console.log(coolGradient.multiline(banner));
      console.log(
        chalk.hex("#a855f7")(`  v${pkg.version}`) +
        chalk.dim("  ·  ") +
        chalk.dim("scaffold full-stack projects in seconds\n")
      );

      const answers = await prompts();
      console.log("");
      await installer(answers);

      // Build summary
      const { project, frontend, style, backend, database, orm, redis, packageManager, presetName, extras = [] } = answers;
      const lines = [];

      if (presetName) lines.push(chalk.hex("#feca57")("  preset    ") + chalk.white.bold(presetName));
      if (frontend !== "None") lines.push(chalk.cyan("  frontend  ") + chalk.white.bold(frontend));
      if (style && style !== "None") lines.push(chalk.magenta("  styling   ") + chalk.white.bold(style));
      if (backend && backend !== "None") lines.push(chalk.yellow("  backend   ") + chalk.white.bold(backend));
      if (database && database !== "None") {
        const dbLabel = orm ? `${database} + ${orm}` : database;
        lines.push(chalk.green("  database  ") + chalk.white.bold(dbLabel));
      }
      if (redis) lines.push(chalk.red("  cache     ") + chalk.white.bold("Redis"));
      if (extras.length > 0) lines.push(chalk.hex("#54a0ff")("  extras    ") + chalk.white.bold(extras.join(", ")));
      lines.push(chalk.blue("  pkg mgr   ") + chalk.white.bold(packageManager));

      const devCmd = packageManager === "npm" ? "npm run dev" : `${packageManager} dev`;
      const gradientLine = coolGradient("  ──────────────────────────────────────");

      console.log("\n" + chalk.green.bold("  > Project created successfully.") + "\n");
      console.log(lines.join("\n"));
      console.log("\n" + gradientLine);
      console.log(chalk.dim("\n  Next steps:\n"));
      console.log(chalk.cyan(`    $ cd ${project}`));
      console.log(chalk.cyan(`    $ ${devCmd}\n`));

    } catch (error) {
      console.log(
        "\n" +
        boxen(
          chalk.red("Error: ") + chalk.white(error.message),
          {
            padding: { top: 0, bottom: 0, left: 1, right: 1 },
            margin: { top: 0, bottom: 1, left: 2, right: 2 },
            borderStyle: "round",
            borderColor: "red",
          }
        )
      );
      process.exit(1);
    }
  });

program.parse();
