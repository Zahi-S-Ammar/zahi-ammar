import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import type { ResolvedConfig } from "vite";
import { mockupPreviewPlugin } from "./mockupPreviewPlugin";

const previewRoutes = ["[__mockup].preview.$.tsx", "[__component].preview.$.tsx"];

async function withProject(check: (root: string) => Promise<void>) {
  const root = await mkdtemp(path.join(tmpdir(), "preview-route-regression-"));
  try {
    await mkdir(path.join(root, "src/lib"), { recursive: true });
    await writeFile(path.join(root, "package.json"), JSON.stringify({ dependencies: { "@tanstack/react-router": "1" } }));
    await writeFile(path.join(root, "src/lib/sitemap.ts"), "export const sitemapRouteInventoryVersion = 1;\n");
    await check(root);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

async function configure(root: string) {
  const hook = mockupPreviewPlugin().configResolved;
  assert.ok(hook);
  const handler = typeof hook === "function" ? hook : hook.handler;
  await handler.call({} as never, { root } as ResolvedConfig);
}

test("generated preview routes contain exactly one sitemap declaration", async () => {
  await withProject(async (root) => {
    await configure(root);
    for (const file of previewRoutes) {
      const source = await readFile(path.join(root, "src/routes", file), "utf8");
      assert.equal(source.match(/staticData:\s*\{ sitemap: false \}/g)?.length, 1, file);
    }
  });
});

test("configuration leaves already-installed preview routes untouched", async () => {
  await withProject(async (root) => {
    await mkdir(path.join(root, "src/routes"), { recursive: true });
    const original = new Map<string, { source: string; modified: bigint }>();
    for (const file of previewRoutes) {
      const source = await readFile(new URL(`./src/routes/${file}`, import.meta.url), "utf8");
      const destination = path.join(root, "src/routes", file);
      await writeFile(destination, source);
      original.set(file, { source, modified: (await stat(destination, { bigint: true })).mtimeNs });
    }
    await configure(root);
    await configure(root);
    for (const file of previewRoutes) {
      const before = original.get(file);
      assert.ok(before);
      const destination = path.join(root, "src/routes", file);
      assert.equal(await readFile(destination, "utf8"), before.source, file);
      assert.equal((await stat(destination, { bigint: true })).mtimeNs, before.modified, file);
    }
  });
});