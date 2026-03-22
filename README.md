<p align="center">
  <h1 align="center">stackzap ⚡</h1>
  <p align="center">A powerhouse CLI to scaffold full-stack projects with your favorite modern tools — in seconds.</p>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/stackzap"><img src="https://img.shields.io/npm/v/stackzap.svg?style=flat-square&color=cb3837" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/stackzap"><img src="https://img.shields.io/npm/dm/stackzap.svg?style=flat-square&color=blue" alt="npm downloads"></a>
  <a href="https://github.com/shaury/stackzap/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/stackzap.svg?style=flat-square&color=green" alt="license"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/node/v/stackzap.svg?style=flat-square&color=339933" alt="node version"></a>
</p>

---

## ✨ Features

- **Two modes** — pick a famous **Preset** stack or **Custom Mix-and-Match** every layer
- **6 frontend frameworks** — React, Next.js, Vue.js, Nuxt.js, SvelteKit, or none
- **4 backend frameworks** — Express, Fastify, Hono, NestJS
- **3 databases + 4 ORMs** — MongoDB/Mongoose, PostgreSQL/Prisma, PostgreSQL/Drizzle, SQLite
- **5 styling options** — Tailwind CSS, CSS Modules, Sass/SCSS, shadcn/ui, Chakra UI
- **Optional Redis** caching layer with `ioredis`
- **Named presets** — T3, MERN, PERN, MEVN — one selection scaffolds everything
- **Package manager freedom** — npm, yarn, or pnpm
- **Auto-generated `.env`** with context-aware defaults
- **Beautiful terminal UI** — gradient banner, progress steps, boxed summary
- **Safe by default** — input validation, directory guards, Node ≥ 14 check

---

## 📦 Installation

```bash
npm install -g stackzap
```

Or run directly:

```bash
npx stackzap init
```

---

## 🚀 Quick Start

```bash
stackzap init
```

### Step 1: Choose your mode

```
? ⚡ How do you want to start?
  ❯ 🚀 Popular Preset    (T3, MERN, PERN, MEVN)
    🔧 Custom Mix-and-Match (Pick each layer)
```

### Preset Mode

Pick a battle-tested stack in one selection:

| Preset | Stack |
|--------|-------|
| **T3** | Next.js · tRPC · Prisma · NextAuth · Tailwind |
| **MERN** | MongoDB · Express · React · Tailwind |
| **PERN** | PostgreSQL · Express · React · Prisma · Tailwind |
| **MEVN** | MongoDB · Express · Vue.js · Tailwind |

### Custom Mode

Pick each layer individually:

```
? 📁 Project name?            my-app
? ⚛️  Frontend framework?     React / Next.js / Vue.js / Nuxt.js / SvelteKit / None
? 🎨 Styling?                 Tailwind / CSS Modules / Sass / shadcn/ui / Chakra UI / None
? 🖥️  Backend framework?      Express / Fastify / Hono / NestJS / None
? 🗄️  Database?               MongoDB / PostgreSQL / SQLite / None
? 🔗 ORM / Driver?            Mongoose / Prisma / Drizzle / better-sqlite3
? ⚡ Add Redis caching layer?  Yes / No
? 📦 Package manager?         npm / yarn / pnpm
```

---

## 🗂️ Supported Technologies

| Category | Options |
|----------|---------|
| **Frontend** | React (Vite), Next.js, Vue.js (Vite), Nuxt.js, SvelteKit |
| **Backend** | Express, Fastify, Hono, NestJS |
| **Database** | MongoDB, PostgreSQL, SQLite |
| **ORM / Driver** | Mongoose, Prisma, Drizzle, better-sqlite3 |
| **Styling** | Tailwind CSS, CSS Modules, Sass/SCSS, shadcn/ui, Chakra UI |
| **Cache** | Redis (ioredis) |
| **Pkg Manager** | npm, yarn, pnpm |

---

## 📖 Example — MERN Preset

```bash
$ npx stackzap init

 ⚡ How do you want to start?  🚀 Popular Preset
 📁 Project name?              my-app
 🏆 Choose a preset:           MERN Stack
 📦 Package manager?           npm

  [1/5] ✔ React scaffolded
  [2/5] ✔ Base dependencies installed
  [3/5] ✔ Tailwind CSS configured
  [4/5] ✔ Express installed
  [5/5] ✔ .env generated

  ╭────────────── ⚡ StackZap ───────────────╮
  │   ✔ Project created successfully!        │
  │                                          │
  │   ★ Preset:    MERN                      │
  │   ◆ Frontend:  React                     │
  │   ◆ Styling:   Tailwind                  │
  │   ◆ Backend:   Express                   │
  │   ◆ Database:  MongoDB + Mongoose        │
  │   ◆ Pkg Mgr:   npm                       │
  │                                          │
  │   $ cd my-app                            │
  │   $ npm run dev                          │
  ╰──────────────────────────────────────────╯
```

---

## 🔒 Security

- **Input validation** — blocks path traversal (`..`, `/`, `\`), dot-prefixed names
- **Directory guard** — refuses to overwrite existing directories
- **Node version check** — requires Node.js ≥ 14
- **No eval / no remote code** — all scaffolding uses trusted npm packages

---

## ⚙️ Requirements

- **Node.js** ≥ 14.0.0
- One of **npm**, **yarn**, or **pnpm**

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repo
2. Create your branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is [MIT](./LICENSE) licensed.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/shaury">shaury</a>
</p>
