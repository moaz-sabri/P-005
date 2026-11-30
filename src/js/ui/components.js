import { h } from "./dom.js";
import { t, locale } from "../i18n/index.js";
import { fromISO } from "../domain/dates.js";
import { CATEGORIES } from "../domain/schema.js";

export const categoryIcon = id => CATEGORIES.find(c => c[0] === id)?.[1] ?? "📌";
export const dateText = (s, opts = { day: "numeric", month: "short" }) => fromISO(s).toLocaleDateString(locale(), opts);

export const card = (title, ...body) => h("section.card.mb-3", {},
    h("div.card-body", {}, title && h("h2.h6.text-body-secondary.mb-3", {}, title), ...body));
export const empty = () => h("p.text-body-secondary.text-center.my-3", {}, t("empty"));
export const list = rows => rows.length ? h("ul.items", {}, rows) : empty();
export const meta = (...parts) => parts.filter(Boolean).join(" · ");

export const row = ({ lead, strong, late, title, subtitle, struck, end, actions, extra }) => h("li.item", { class: late && "is-late" },
    h("span.lead-tile", { class: strong && "is-strong", "aria-hidden": "true" }, lead),
    h("div.flex-grow-1.min-w-0", {},
        h("div.text-break.fw-medium", { class: struck && "is-struck", dir: "auto" }, title),
        subtitle && h("small.text-body-secondary.d-block", { dir: "auto" }, subtitle), extra),
    end && h("div.fw-semibold", {}, end),
    actions);

export const button = (label, onclick, variant = "outline-secondary", extra = {}) =>
    h(`button.btn.btn-sm.btn-${variant}`, { type: "button", onclick, ...extra }, label);
export const buttons = (...items) => h("div.d-flex.flex-wrap.gap-2.mb-3", {}, items);
// Placed on the title line by main.js. Labels are short; the full name is read aloud.
export const actions = (...items) => h("div.page-actions", {}, items);
export const action = (label, name, onclick, variant = "outline-primary", extra = {}) =>
    button(label, onclick, variant, { "aria-label": name, title: name, ...extra });

export const stat = (label, value) => h("div.col", {},
    h("div.card.h-100", {}, h("div.card-body", {}, h("div.small.text-body-secondary", {}, label), h("div.stat", {}, value))));

export const bar = (ratio, label) => h("div.progress", { role: "progressbar", "aria-label": label, "aria-valuenow": Math.round(ratio * 100), "aria-valuemin": 0, "aria-valuemax": 100 },
    h("div.progress-bar", { style: `width:${Math.min(100, ratio * 100)}%` }));

// Segmented filter above a list.
export const segmented = (options, value, onchange) => h("div.choices.mb-3", { role: "group" },
    options.map(([v, text]) => h("button.segment", { type: "button", class: v === value && "is-on", "aria-pressed": String(v === value), onclick: () => onchange(v) }, text)));

export function toast(message, error = false) {
    const el = h("div.app-toast", { role: "status" }, error ? `⚠︎ ${message}` : `✓ ${message}`);
    document.body.append(el);
    setTimeout(() => el.remove(), 3000);
}
