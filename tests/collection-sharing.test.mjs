import test from "node:test";
import assert from "node:assert/strict";
import { canShareCollectionImage, isCancelledShare } from "../lib/collection-sharing.ts";

const file = new File(["png"], "collection.png", { type: "image/png" });

test("file sharing requires the actual prepared image to pass the browser capability check", () => {
  let checked;
  assert.equal(canShareCollectionImage(file, {
    share() {},
    canShare(data) { checked = data; return data.files[0] === file; },
  }), true);
  assert.deepEqual(checked, { files: [file] });
});

test("link-only, unsupported and blocked browsers all use the image download fallback", () => {
  assert.equal(canShareCollectionImage(file, { share() {} }), false);
  assert.equal(canShareCollectionImage(file, {}), false);
  assert.equal(canShareCollectionImage(file, { share() {}, canShare() { return false; } }), false);
  assert.equal(canShareCollectionImage(file, { share() {}, canShare() { throw new DOMException("Blocked", "NotAllowedError"); } }), false);
});

test("cancelled native shares are quiet while permission and transmission failures stay visible", () => {
  assert.equal(isCancelledShare(new DOMException("Cancelled", "AbortError")), true);
  assert.equal(isCancelledShare({ name: "AbortError" }), true);
  assert.equal(isCancelledShare(new DOMException("Blocked", "NotAllowedError")), false);
  assert.equal(isCancelledShare(new DOMException("Failed", "DataError")), false);
  assert.equal(isCancelledShare(null), false);
});
