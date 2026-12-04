#!/usr/bin/env node
// @ts-check
/**
 * @fileoverview Checks packages/design-system against the design system format and exits non-zero on any problem.
 */
import { fileURLToPath } from "node:url";
import { validateDesignSystem } from "../lib/validate.js";

const packageDir = fileURLToPath(new URL("../../design-system", import.meta.url));
const problems = await validateDesignSystem(packageDir);

if (problems.length > 0) {
	console.error(`The design system has ${problems.length} problem${problems.length === 1 ? "" : "s"}:\n- ${problems.join("\n- ")}`);
	process.exit(1);
}

console.log("The design system is valid.");
