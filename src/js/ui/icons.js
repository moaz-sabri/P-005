// Line icons drawn on a 24px grid; they take the text colour.
const PATHS = {
    today: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19",
    tasks: "M9 6h11M9 12h11M9 18h11M3.5 6l1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2",
    sessions: "M12 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 9v4l3 2M9 2h6",
    notes: "M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7",
    habits: "M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4",
    reports: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    settings: "M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4"
};
const NS = "http://www.w3.org/2000/svg";

export function icon(name) {
    const svg = document.createElementNS(NS, "svg");
    for (const [key, value] of Object.entries({ class: "icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) svg.setAttribute(key, value);
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", PATHS[name]);
    svg.append(path);
    return svg;
}
