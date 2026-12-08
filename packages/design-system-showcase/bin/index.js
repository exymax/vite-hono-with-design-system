#!/usr/bin/env node
// @ts-check
/**
 * @fileoverview Rewrites packages/design-system/docs/index.md from the package, for when the dev server isn't running.
 */
import { fileURLToPath } from "node:url";
import { writeDocsIndex } from "../lib/docs-index.js";

const packageDir = fileURLToPath(new URL("../../design-system", import.meta.url));
const changed = await writeDocsIndex(packageDir);

console.log(changed ? "docs/index.md rewritten" : "docs/index.md is up to date");
