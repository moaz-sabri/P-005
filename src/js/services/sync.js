// Optional sync with the account (sign-in through TAM). Without an account nothing here talks to a server.
// tracked(): every committed change of a synced store is noted in "outbox" in the same transaction,
//   so changes made offline or before signing in are never missed.
// createSync(): pushes the outbox and pulls the account's changes after the cursor; the latest edit wins.
import { clean, STORES } from "../domain/schema.js";

const SYNCED = new Set(STORES);
const BATCH = 200;
const ROUNDS = 20;
// Local records claimed at the first sync of an account never overwrite what the account already has.
export const CLAIM_AT = 1;
const outboxKey = (store, id) => `${store}/${id}`;
const note = (store, rid, at) => ({ store: "outbox", put: { id: outboxKey(store, rid), store, rid, at } });

export function tracked(store, now = Date.now) {
    return {
        all: store.all,
        /** @returns {Promise<boolean>} whether a synced store changed */
        async commit(ops) {
            const at = now();
            const notes = new Map();
            for (const op of ops) {
                if (!SYNCED.has(op.store)) continue;
                const ids = op.clear ? (await store.all(op.store)).map(r => r.id) : [op.put ? op.put.id : op.remove];
                for (const id of ids) notes.set(outboxKey(op.store, id), note(op.store, id, at));
            }
            await store.commit([...ops, ...notes.values()]);
            return notes.size > 0;
        }
    };
}

/**
 * @param {{ store: {all: Function, commit: Function}, api: (path: string, body?: object) => Promise<any> }} deps
 * store is the raw storage: remote changes are applied without being noted as local edits.
 */
export function createSync({ store, api }) {
    let running = null;
    const meta = async () => (await store.all("sync"))[0] ?? { id: "meta", owner: "", cursor: null, at: 0 };
    const saveMeta = m => store.commit([{ store: "sync", put: { ...m, id: "meta" } }]);

    // First sync of this device with the account: every local record not already pending is offered as fill-only.
    async function claim() {
        const pending = new Set((await store.all("outbox")).map(o => o.id));
        const ops = [];
        for (const s of STORES) {
            for (const r of await store.all(s)) if (!pending.has(outboxKey(s, r.id))) ops.push(note(s, r.id, CLAIM_AT));
        }
        await store.commit(ops);
    }

    async function round(m) {
        const outbox = (await store.all("outbox")).slice(0, BATCH);
        const records = {};
        for (const o of outbox) records[o.store] ??= new Map((await store.all(o.store)).map(r => [r.id, r]));
        const changes = outbox.map(o => ({ store: o.store, id: o.rid, data: records[o.store].get(o.rid) ?? null, at: o.at }));
        const res = await api("/api/sync", { since: m.cursor ?? 0, changes });

        // Sent changes leave the outbox, unless edited again meanwhile; those keep the local copy.
        const current = new Map((await store.all("outbox")).map(o => [o.id, o]));
        const sent = new Set(outbox.filter(o => current.get(o.id)?.at === o.at).map(o => o.id));
        const ops = [...sent].map(id => ({ store: "outbox", remove: id }));
        let applied = 0;
        for (const c of [...res.changes, ...res.conflicts]) {
            if (!SYNCED.has(c.store) || (current.has(outboxKey(c.store, c.id)) && !sent.has(outboxKey(c.store, c.id)))) continue;
            let op;
            try {
                op = c.data === null ? { store: c.store, remove: c.id } : { store: c.store, put: clean(c.store, c.data) };
            } catch {
                continue;   // a record this version cannot read stays on the server
            }
            ops.push(op);
            applied++;
        }
        const next = { ...m, cursor: res.cursor, at: Date.now() };
        ops.push({ store: "sync", put: next });
        await store.commit(ops);
        return { next, applied, rejected: res.rejected, more: res.more || outbox.length === BATCH };
    }

    async function run() {
        let m = await meta();
        if (!m.owner) return null;
        if (m.cursor === null) await claim();
        const result = { applied: 0, rejected: [] };
        for (let i = 0; i < ROUNDS; i++) {
            const r = await round(m);
            m = r.next;
            result.applied += r.applied;
            result.rejected.push(...r.rejected);
            if (!r.more) break;
        }
        return result;
    }

    return {
        meta,
        pending: async () => (await store.all("outbox")).length,
        /** One sync at a time; resolves to {applied, rejected} or null without an account. */
        sync: () => running ??= run().finally(() => { running = null; }),
        /**
         * Signed in as owner. Data without an owner (or the same owner's) is kept and merged into the account.
         * Data of another account leaves this device: it is on that account already, except changes never sent.
         * @returns {Promise<"same"|"merged"|"replaced">}
         */
        async adopt(owner) {
            const m = await meta();
            if (m.owner === owner && m.cursor !== null) return "same";
            const replaced = Boolean(m.owner) && m.owner !== owner;
            const ops = replaced ? [...STORES, "outbox"].map(s => ({ store: s, clear: true })) : [];
            await store.commit([...ops, { store: "sync", put: { id: "meta", owner, cursor: null, at: 0 } }]);
            return replaced ? "replaced" : "merged";
        },
        /** Signed out: the data stays on this device (and reaches the account again at the next sign-in). */
        release: async () => saveMeta({ ...(await meta()), cursor: null })
    };
}
