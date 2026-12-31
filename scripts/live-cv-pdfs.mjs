#!/usr/bin/env node
/**
 * Confirm that the exact twelve committed application PDFs are served by
 * GitHub Pages, byte for byte. Each file is pinned by SHA256 (the six
 * originals match issue #40; update the pin deliberately when a new edition
 * is published). A green HTML build is not enough, nor is a 200 response
 * serving HTML.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const base = "https://gracianb.github.io/GracianB/";
const expected = {
  "Gracian_Baena_CV_2026_EN.pdf": "5077efeb0f2984b1554bf42d4f06b7540942ddde003e87d64f67124117ca646b",
  "Gracian_Baena_CV_2026_ES.pdf": "5f41919844f0f587db61ea0471e51f17dfee6434402bb69b4ba18ef9acda84c2",
  "Gracian_Baena_CV_TCP_EN.pdf": "666ba709f7c2749b1aa5a4ca6980bd9c10d431e6fccef2084fe47a1fb03a271e",
  "Gracian_Baena_CV_TCP_ES.pdf": "4d7a35aee8cd2e61f86111e370a28c714cc84bd68b6b8e0f5bd8c561d9affccf",
  "Gracian_Baena_CV_Yoga_EN.pdf": "974762e5d87eb0461f0227644bd8917f90302c970f0a95bd4871870b8cfb0fde",
  "Gracian_Baena_CV_Yoga_ES.pdf": "08dbefba95c5bd3252a2b5c76d7b80d38b060e868384408d5c38164b9b3dc9b1",
  "Gracian_Baena_Carta_Presentacion_ES.pdf": "fc28b77738befb2b7f502d22d651bfb0c570ac2ded9e280df09a7ce7f7916c2d",
  "Gracian_Baena_Carta_TCP_ES.pdf": "0cae541d66b64258a850e20c9bfd5089afc4a136297e25b6fb07ab9a2775df49",
  "Gracian_Baena_Carta_Yoga_ES.pdf": "b2443ba13c984cf484f14c7ae15daec4779e24a1e17ee668ae3e16f2f2fe7e57",
  "Gracian_Baena_Cover_Letter_EN.pdf": "ce7e8070362b99255bdc04d92ba2fc74a7d050d0da1da5f52cb48aa6b898f21a",
  "Gracian_Baena_Cover_Letter_TCP_EN.pdf": "f9318295568cfc80c059de8f72516a9704f2e9b4b4365ec75b271322cfe0e0cb",
  "Gracian_Baena_Cover_Letter_Yoga_EN.pdf": "a6372dbf3d1bf0bcd20c922b0021063db448f7c52b94fe7e6f3280013173e5ff"
};
const sha256 = bytes => createHash("sha256").update(bytes).digest("hex");
for (const [name, pin] of Object.entries(expected)) {
  const local = readFileSync(new URL("../" + name, import.meta.url));
  assert.equal(local.subarray(0, 5).toString("ascii"), "%PDF-");
  assert.equal(sha256(local), pin, "Repository PDF differs from its SHA256 pin: " + name);
  const url = base + name + "?sha=" + pin.slice(0, 12);
  let lastError;
  let passed = false;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const response = await fetch(url, {
        redirect: "follow",
        headers: { "user-agent": "GracianB-CV-PDF-Integrity/2", "cache-control": "no-cache" },
        signal: AbortSignal.timeout(20000)
      });
      assert.equal(response.status, 200, "PDF URL returned " + response.status + ": " + url);
      assert.match(response.headers.get("content-type") ?? "", /application\/pdf/i, "PDF URL served incorrect type");
      assert.equal(new URL(response.url).hostname, "gracianb.github.io", "Unexpected redirect");
      const remote = Buffer.from(await response.arrayBuffer());
      assert.equal(remote.subarray(0, 5).toString("ascii"), "%PDF-");
      assert.equal(sha256(remote), pin, "Published file differs from pin: " + name);
      console.log("LIVE PDF PASS " + name + " (" + remote.length + " bytes)");
      passed = true;
      break;
    } catch (e) {
      lastError = e;
      if (attempt < 4) await new Promise(resolve => setTimeout(resolve, attempt * 1500));
    }
  }
  if (!passed) throw new Error("LIVE PDF FAIL " + name + ": " + lastError);
}
console.log("GITHUB PAGES PDF 12/12 VERIFIED");
