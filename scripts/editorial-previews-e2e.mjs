#!/usr/bin/env node
// Browser-step companion to editorial-previews-static.mjs: after the removal
// of the third-party previews there is nothing to render, so this re-checks
// the absence contract in the browser job instead of launching Chromium.
import "./editorial-previews-static.mjs";
