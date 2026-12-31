#!/usr/bin/env node
// Guard: third-party previews were removed from the public hub on 2026-12-31
// (owner decision; the material lives in private repositories until its owners
// publish it themselves). This contract fails if they come back.
import assert from "node:assert/strict";
import {existsSync,readFileSync} from "node:fs";
for(const dir of ["aga-vista-previa","maria-romera-vista-previa"])
  assert.ok(!existsSync(dir),"Third-party preview returned to the public hub: "+dir);
for(const file of ["index.html","README.md","sitemap.xml","robots.txt"]){
  const text=readFileSync(file,"utf8");
  assert.doesNotMatch(text,/aga-vista-previa|maria-romera-vista-previa/,file+" must not link third-party previews");
}
console.log("PREVIEW ABSENCE PASS — no third-party previews in the public hub");
