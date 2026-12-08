/**
 * @fileoverview Types of brand.js, for the apps' TypeScript, which reads no JavaScript.
 */
import type { BrandFile, BrandFileKind } from "./types";

export const BRAND_FILES: BrandFileKind[];
export function listBrandFiles(fileNames: string[]): BrandFile[];
