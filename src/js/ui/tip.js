// The "?" next to a title: a short explanation with a link to the guide.
import { h } from "./dom.js";
import { t, pick } from "../i18n/index.js";
import { TOPICS } from "../i18n/strings.js";
import { attachPopover } from "./popover.js";

export function tip(id) {
    const topic = TOPICS.find(x => x.id === id);
    const panel = h("div.menu.tip-panel", { role: "note" },
        h("strong.d-block.mb-1", {}, pick(topic.title)), h("div", {}, pick(topic.tip)),
        h("a.d-inline-block.mt-2.fw-semibold", { href: `#help/${id}`, onclick: () => panel.hidePopover() }, t("readMore")));
    const trigger = h("button.tip", { type: "button", "aria-label": `${t("help")}: ${pick(topic.title)}` }, t("questionMark"));
    attachPopover(trigger, panel);
    return h("span.tip-wrap", {}, trigger, panel);
}
