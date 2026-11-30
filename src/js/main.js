// Composition root: wires storage → service → pages.
import { openIdb } from "./data/idb.js";
import { createService, ActiveSessionError } from "./services/app.js";
import { setLang, getLang, dir, t } from "./i18n/index.js";
import { h } from "./ui/dom.js";
import { toast } from "./ui/components.js";
import { watchSession } from "./ui/watch.js";
import { watchInstall } from "./ui/install.js";
import { createAutoBackup } from "./services/autobackup.js";
import { freeSessionForm, taskForm, noteForm } from "./ui/forms.js";
import { today } from "./ui/pages/today.js";
import { tasks } from "./ui/pages/tasks.js";
import { sessions } from "./ui/pages/sessions.js";
import { notes } from "./ui/pages/notes.js";
import { habits } from "./ui/pages/habits.js";
import { reports } from "./ui/pages/reports.js";
import { settings } from "./ui/pages/settings.js";
import { help } from "./ui/pages/help.js";
import { tip } from "./ui/tip.js";
import { icon } from "./ui/icons.js";

// Settings and the guide sit in the header, not in the tabs.
const PAGES = { today, tasks, sessions, notes, habits, reports, settings, help };
const TABS = ["today", "tasks", "sessions", "notes", "habits", "reports"];
// The guide topic behind each page's "?".
const TIPS = { today: "start", tasks: "tasks", sessions: "sessions", notes: "notes", habits: "habits", reports: "reports", settings: "data" };
// Targets of the manifest shortcuts.
const QUICK = { "new-session": freeSessionForm, "new-task": taskForm, "new-note": noteForm };
const dark = matchMedia("(prefers-color-scheme: dark)");

async function boot() {
    const store = await openIdb();
    let autoBackup = null;
    // Every committed change is mirrored to the backup file, if one was chosen.
    const db = { all: store.all, commit: async ops => { await store.commit(ops); autoBackup?.schedule(); } };
    const service = createService(db);
    const ctx = { db, service, data: null };
    const current = () => {
        const name = location.hash.slice(1).split("/")[0];
        return PAGES[name] ? name : "today";
    };

    function applyAppearance() {
        const { lang, theme } = ctx.data.settings;
        setLang(lang);
        document.documentElement.lang = getLang();
        document.documentElement.dir = dir();
        document.documentElement.dataset.bsTheme = theme === "auto" ? (dark.matches ? "dark" : "light") : theme;
        const sheet = dir() === "rtl" ? "app.rtl.css" : "app.css";
        const styles = document.getElementById("styles");
        if (styles.getAttribute("href") !== sheet) styles.setAttribute("href", sheet);
    }

    let shown = "";
    ctx.render = () => {
        const name = current();
        document.getElementById("nav").replaceChildren(...TABS.map(key =>
            h("a.nav-link", { href: `#${key}`, class: key === name && "active", "aria-current": key === name && "page" },
                icon(key), h("span", {}, t(key)))));
        document.title = `${t(name)} · Notes`;
        for (const [id, page, content] of [["help-link", "help", t("questionMark")], ["settings-link", "settings", icon("settings")]]) {
            const link = document.getElementById(id);
            link.replaceChildren(content);
            link.setAttribute("aria-label", t(page));
            link.classList.toggle("active", name === page);
        }
        const content = [PAGES[name](ctx)].flat(Infinity).filter(Boolean);
        const toolbar = content[0]?.classList.contains("page-actions") && content.shift();
        document.getElementById("main").replaceChildren(
            h("div.page-head", {}, h("h1.h4", {}, t(name)), TIPS[name] && tip(TIPS[name]), toolbar), ...content);
        const topic = name === "help" && document.getElementById(`help-${location.hash.split("/")[1]}`);
        if (topic) topic.scrollIntoView({ block: "center" });
        else if (name !== shown) scrollTo(0, 0);
        shown = name;
    };
    ctx.refresh = async () => {
        ctx.data = await service.load();
        applyAppearance();
        ctx.render();
    };
    ctx.run = async action => {
        try {
            await action();
        } catch (e) {
            if (!(e instanceof ActiveSessionError)) console.error(e);
            toast(t(e instanceof ActiveSessionError ? "busy" : "failed"), true);
        }
        await ctx.refresh();
    };

    autoBackup = createAutoBackup(service.load, () => {
        if (ctx.data && !document.querySelector("dialog[open]")) ctx.render();
    });
    ctx.autoBackup = autoBackup;
    await ctx.refresh();
    const quick = () => {
        const action = QUICK[location.hash.slice(1)];
        if (!action) return;
        history.replaceState(null, "", "#today");
        ctx.render();
        document.querySelector("dialog[open]")?.close();
        action(ctx);
    };
    addEventListener("hashchange", () => { ctx.render(); quick(); });
    watchInstall(() => { if (!document.querySelector("dialog[open]")) ctx.render(); });
    quick();
    autoBackup.init().then(ctx.render).catch(e => console.warn(e));
    dark.addEventListener("change", applyAppearance);
    // Other tabs may have changed the data while this one was hidden.
    document.addEventListener("visibilitychange", () => {
        if (!document.hidden && !document.querySelector("dialog[open]")) ctx.refresh();
    });
    watchSession(() => ctx.data);
    // Ask the browser not to evict the database under storage pressure.
    navigator.storage?.persist?.();
    // Service workers need HTTPS or localhost; without one the app still runs, only not offline.
    if ("serviceWorker" in navigator) {
        const updating = Boolean(navigator.serviceWorker.controller);
        navigator.serviceWorker.addEventListener("controllerchange", () => { if (updating) toast(t("updated")); });
        navigator.serviceWorker.register("sw.js").catch(e => console.warn(e));
    }
}

boot().catch(e => {
    console.error(e);
    document.getElementById("main").textContent = "تعذر فتح قاعدة البيانات المحلية. Could not open the local database.";
});
