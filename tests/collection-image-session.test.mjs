import test from "node:test";
import assert from "node:assert/strict";
import { createCollectionImageSession } from "../lib/collection-image-session.ts";

function deferred() {
  let resolve;
  const promise = new Promise((done) => { resolve = done; });
  return { promise, resolve };
}

function fixture() {
  const updates = [];
  const revoked = [];
  const session = createCollectionImageSession({
    createUrl: (image) => `blob:${image.name}`,
    revokeUrl: (url) => revoked.push(url),
    onChange: (state) => updates.push(state),
  });
  return { session, updates, revoked };
}

test("a changed collection cannot use the previous PNG while its replacement is prepared", async () => {
  const { session, updates, revoked } = fixture();
  await session.prepare("old collection", async () => ({ name: "old" }));
  assert.equal(session.current("old collection").url, "blob:old");
  assert.equal(session.current("new collection"), null);
  const next = deferred();
  const preparing = session.prepare("new collection", () => next.promise);
  assert.equal(session.current("old collection"), null);
  assert.deepEqual(revoked, ["blob:old"]);
  assert.equal(updates.at(-1).kind, "preparing");
  next.resolve({ name: "new" });
  await preparing;
  assert.equal(session.current("new collection").url, "blob:new");
});

test("a slower old snapshot never replaces the latest collection image", async () => {
  const { session, updates } = fixture();
  const old = deferred();
  const latest = deferred();
  const oldTask = session.prepare("old", () => old.promise);
  const latestTask = session.prepare("latest", () => latest.promise);
  latest.resolve({ name: "latest" });
  await latestTask;
  old.resolve({ name: "old" });
  await oldTask;
  assert.equal(session.current("latest").url, "blob:latest");
  assert.equal(updates.filter((state) => state.kind === "ready").length, 1);
});

test("reopening pending preparation reuses the PNG and closing discards late completion", async () => {
  const { session, updates } = fixture();
  const pending = deferred();
  let generated = 0;
  const generate = () => { generated++; return pending.promise; };
  const first = session.prepare("same", generate);
  session.clear();
  const second = session.prepare("same", generate);
  assert.equal(generated, 1);
  session.clear();
  pending.resolve({ name: "late" });
  await Promise.all([first, second]);
  assert.equal(session.current("same"), null);
  assert.equal(updates.at(-1).kind, "idle");
});
