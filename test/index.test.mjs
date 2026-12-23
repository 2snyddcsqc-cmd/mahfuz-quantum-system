import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.mjs";

test("GET /health returns a non-cacheable healthy response", async () => {
  const response = await worker.fetch(new Request("https://example.com/health"));

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
  assert.equal(response.headers.get("Cache-Control"), "no-store");
});

test("unknown paths return 404", async () => {
  const response = await worker.fetch(new Request("https://example.com/"));

  assert.equal(response.status, 404);
});

test("non-GET health requests return 405", async () => {
  const response = await worker.fetch(
    new Request("https://example.com/health", { method: "POST" }),
  );

  assert.equal(response.status, 405);
  assert.equal(response.headers.get("Allow"), "GET");
});
