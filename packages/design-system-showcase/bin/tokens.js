#!/usr/bin/env node
// @ts-check
/**
 * @fileoverview Regenerates packages/design-system/tokens.css from design-system.json, for when the dev server isn't running.
 */
import { fileURLToPath } from "node:url";
import { writeTokensCss } from "../lib/tokens.js";

const packageDir = fileURLToPath(new URL("../../design-system", import.meta.url));
const changed = await writeTokensCss(packageDir);

console.log(changed ? "tokens.css regenerated" : "tokens.css is up to date");
