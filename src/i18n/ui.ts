/**
 * All UI copy lives here. Nothing user-facing is hard-coded in components.
 * `en` is the source of truth: adding a key there makes TypeScript demand it
 * in `es` too.
 *
 * Placeholders use {name} syntax and are filled by t(key, vars).
 */

export const languages = { en: "English", es: "Español" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

const en = {
  /* ---------- document ---------- */
  "meta.title": "{name} — developer",
  "meta.description":
    "{name} is a developer based in {location}. Small, fast, careful software, with a terminal for a front door.",
  "meta.role": "developer",

  /* ---------- navigation ---------- */
  "nav.home": "home",
  "nav.projects": "projects",
  "nav.about": "about",
  "nav.contact": "contact",
  "nav.skip": "skip to content",
  "nav.label": "main navigation",
  "nav.theme": "toggle light/dark theme",
  "nav.lang": "ver en español",
  "nav.top": "back to top",

  /* ---------- hero / shell ---------- */
  "hero.prompt": "{handle}@home",
  "hero.cmd": "whoami",
  "hero.role": "Developer & builder.",
  "hero.bio": "I make small, fast, careful software for the web.",
  "hero.meta.location": "location:",
  "hero.meta.status": "status:",
  "hero.hint": "type `help` to look around — or just scroll.",
  "status.open": "open to work",
  "status.closed": "not looking right now",

  "shell.label": "interactive terminal",
  "shell.log": "terminal output",
  "shell.input": "terminal input — type help and press enter",
  "shell.placeholder": "type a command…",
  "shell.help":
    "commands:\n  help            this list\n  whoami          who I am\n  ls projects     list projects\n  open <slug>     open a project\n  cat about       short bio\n  cv              download CV\n  contact         email & links\n  theme           switch light/dark\n  clear           clear the screen",
  "shell.unknown": "command not found: {cmd} — try `help`",
  "shell.openUsage": "usage: open <slug>   (see `ls projects`)",
  "shell.openMissing": "no such project: {slug}",
  "shell.noProjects": "no projects yet.",
  "shell.theme": "theme set to {theme}",
  "shell.cv": "cv: not published yet — ask me at {email}",
  "shell.contact": "mail: {email}\ngh:   {github}\nin:   {linkedin}",

  /* ---------- home sections ---------- */
  "home.about.title": "01 / about",
  "home.about.cmd": "cat about.md",
  "home.about.more": "read more",
  "home.projects.title": "02 / projects",
  "home.projects.cmd": "ls -l ~/projects",
  "home.projects.all": "all projects ({count})",
  "home.now.title": "03 / now",
  "home.now.cmd": "cat now.txt",
  "home.now.text":
    "Currently: {status}. Based in {location}, working remote-friendly hours (UTC-4). Recent focus: small tools, developer experience, and shipping things that stay up.",
  "home.contact.title": "04 / contact",
  "home.contact.cmd": "mail -s hi",
  "home.contact.text":
    "Hiring, freelance, or just want to talk shop? Email is fastest.",
  "home.contact.cta": "start an email",
  "home.contact.elsewhere": "elsewhere",

  /* ---------- projects ---------- */
  "projects.title": "projects",
  "projects.cmd": "ls -l ~/projects",
  "projects.intro":
    "Selected work. Placeholder entries for now — the real case studies land once the content is written.",
  "projects.count": "{count} entries",
  "projects.empty": "nothing here yet.",

  "project.overview": "overview",
  "project.stack": "stack",
  "project.links": "links",
  "project.live": "live",
  "project.repo": "source",
  "project.year": "year",
  "project.status": "status",
  "project.back": "cd ..",

  "status.shipped": "shipped",
  "status.wip": "in progress",
  "status.archived": "archived",

  /* ---------- about ---------- */
  "about.title": "about",
  "about.cmd": "cat about.md",
  "about.short":
    "I'm {name}, a developer based in {location}. I build web things end to end — interfaces, APIs, and the unglamorous parts that keep them running.",
  "about.intro1":
    "I care about small bundles, honest copy, sensible defaults, and interfaces that don't make people feel stupid.",
  "about.intro2":
    "This site is a terminal because I spend most of my day in one — not because it's a costume. Everything here works with a mouse, a finger and a keyboard.",
  "about.intro3":
    "Outside of work: coffee, long walks, and slowly learning to write shorter sentences.",
  "about.stack.title": "stack",
  "about.exp.title": "experience",
  "about.exp.placeholder":
    "Experience goes here once it's written down. The CV will be generated from the same data.",
  "about.contact.title": "elsewhere",
  "about.cvNote": "CV: coming soon.",

  /* ---------- 404 ---------- */
  "notfound.title": "404",
  "notfound.cmd": "command not found",
  "notfound.body":
    "The page you asked for doesn't exist. It may have moved, or it may never have existed at all.",
  "notfound.cta": "cd ~",

  /* ---------- command palette ---------- */
  "palette.title": "command palette",
  "palette.placeholder": "jump to a section, project or action…",
  "palette.group.sections": "sections",
  "palette.group.projects": "projects",
  "palette.group.actions": "actions",
  "palette.empty": "no matches",
  "palette.hint": "↑↓ move · enter select · esc close",
  "palette.open": "open command palette",
  "palette.close": "close",
  "palette.action.theme": "toggle theme",
  "palette.action.lang": "switch language",
  "palette.action.copy": "copy email address",
  "palette.action.top": "back to top",

  /* ---------- misc ---------- */
  "common.newTab": "opens in a new tab",
  "common.copy": "copy",
  "common.copied": "copied",
  "footer.built": "built with astro · no cookies, no analytics",
  "statusbar.mode": "NORMAL",
  "statusbar.hint": ":help",
  "statusbar.clock": "local time",
} as const;

export type UiKey = keyof typeof en;

const es: Record<UiKey, string> = {
  "meta.title": "{name} — desarrollador",
  "meta.description":
    "{name} es desarrollador con base en {location}. Software pequeño, rápido y cuidado, con una terminal como puerta de entrada.",
  "meta.role": "desarrollador",

  "nav.home": "inicio",
  "nav.projects": "proyectos",
  "nav.about": "sobre mí",
  "nav.contact": "contacto",
  "nav.skip": "saltar al contenido",
  "nav.label": "navegación principal",
  "nav.theme": "cambiar tema claro/oscuro",
  "nav.lang": "view in English",
  "nav.top": "volver arriba",

  "hero.prompt": "{handle}@home",
  "hero.cmd": "whoami",
  "hero.role": "Desarrollador y creador.",
  "hero.bio": "Hago software pequeño, rápido y cuidado para la web.",
  "hero.meta.location": "ubicación:",
  "hero.meta.status": "estado:",
  "hero.hint": "escribe `help` para explorar — o simplemente desplázate.",
  "status.open": "disponible para trabajar",
  "status.closed": "sin búsqueda por ahora",

  "shell.label": "terminal interactiva",
  "shell.log": "salida de la terminal",
  "shell.input": "entrada de terminal — escribe help y presiona enter",
  "shell.placeholder": "escribe un comando…",
  "shell.help":
    "comandos:\n  help            esta lista\n  whoami          quién soy\n  ls projects     listar proyectos\n  open <slug>     abrir un proyecto\n  cat about       biografía corta\n  cv              descargar CV\n  contact         correo y enlaces\n  theme           cambiar claro/oscuro\n  clear           limpiar pantalla",
  "shell.unknown": "comando no encontrado: {cmd} — prueba `help`",
  "shell.openUsage": "uso: open <slug>   (mira `ls projects`)",
  "shell.openMissing": "no existe el proyecto: {slug}",
  "shell.noProjects": "todavía no hay proyectos.",
  "shell.theme": "tema: {theme}",
  "shell.cv": "CV: aún no publicado — escríbeme a {email}",
  "shell.contact": "correo: {email}\ngh:     {github}\nin:     {linkedin}",

  "home.about.title": "01 / sobre mí",
  "home.about.cmd": "cat about.md",
  "home.about.more": "leer más",
  "home.projects.title": "02 / proyectos",
  "home.projects.cmd": "ls -l ~/proyectos",
  "home.projects.all": "todos los proyectos ({count})",
  "home.now.title": "03 / ahora",
  "home.now.cmd": "cat ahora.txt",
  "home.now.text":
    "Actualmente: {status}. Con base en {location}, en horario compatible con remoto (UTC-4). Enfoque reciente: herramientas pequeñas, experiencia de desarrollo y cosas que sigan funcionando.",
  "home.contact.title": "04 / contacto",
  "home.contact.cmd": "mail -s hola",
  "home.contact.text":
    "¿Contratación, freelance, o simplemente ganas de hablar del tema? El correo es lo más rápido.",
  "home.contact.cta": "escribir un correo",
  "home.contact.elsewhere": "en otros lados",

  "projects.title": "proyectos",
  "projects.cmd": "ls -l ~/proyectos",
  "projects.intro":
    "Trabajo seleccionado. Por ahora son entradas de ejemplo — los casos de estudio reales llegan cuando esté escrito el contenido.",
  "projects.count": "{count} entradas",
  "projects.empty": "aquí todavía no hay nada.",

  "project.overview": "resumen",
  "project.stack": "tecnologías",
  "project.links": "enlaces",
  "project.live": "en vivo",
  "project.repo": "código",
  "project.year": "año",
  "project.status": "estado",
  "project.back": "cd ..",

  "status.shipped": "publicado",
  "status.wip": "en progreso",
  "status.archived": "archivado",

  "about.title": "sobre mí",
  "about.cmd": "cat about.md",
  "about.short":
    "Soy {name}, desarrollador con base en {location}. Construyo cosas web de punta a punta: interfaces, APIs y las partes poco glamorosas que las mantienen funcionando.",
  "about.intro1":
    "Me importan los bundles pequeños, el texto honesto, los valores por defecto sensatos y las interfaces que no hacen sentir tonto a nadie.",
  "about.intro2":
    "Este sitio es una terminal porque paso la mayor parte del día en una — no porque sea un disfraz. Todo aquí funciona con mouse, con el dedo y con el teclado.",
  "about.intro3":
    "Fuera del trabajo: café, caminatas largas y aprender despacio a escribir oraciones más cortas.",
  "about.stack.title": "tecnologías",
  "about.exp.title": "experiencia",
  "about.exp.placeholder":
    "La experiencia va aquí cuando esté escrita. El CV se generará desde los mismos datos.",
  "about.contact.title": "en otros lados",
  "about.cvNote": "CV: próximamente.",

  "notfound.title": "404",
  "notfound.cmd": "comando no encontrado",
  "notfound.body":
    "La página que buscas no existe. Puede que se haya movido, o que nunca haya existido.",
  "notfound.cta": "cd ~",

  "palette.title": "paleta de comandos",
  "palette.placeholder": "ir a una sección, proyecto o acción…",
  "palette.group.sections": "secciones",
  "palette.group.projects": "proyectos",
  "palette.group.actions": "acciones",
  "palette.empty": "sin coincidencias",
  "palette.hint": "↑↓ mover · enter elegir · esc cerrar",
  "palette.open": "abrir paleta de comandos",
  "palette.close": "cerrar",
  "palette.action.theme": "cambiar tema",
  "palette.action.lang": "cambiar idioma",
  "palette.action.copy": "copiar correo",
  "palette.action.top": "volver arriba",

  "common.newTab": "se abre en una pestaña nueva",
  "common.copy": "copiar",
  "common.copied": "copiado",
  "footer.built": "hecho con astro · sin cookies, sin analítica",
  "statusbar.mode": "NORMAL",
  "statusbar.hint": ":help",
  "statusbar.clock": "hora local",
};

export const ui: Record<Lang, Record<UiKey, string>> = { en, es };
