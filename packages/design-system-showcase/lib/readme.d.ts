/**
 * @fileoverview Types of readme.js, for the apps' TypeScript, which reads no JavaScript.
 */
import type { ComponentReadme, DocPage, ReadmeBlock } from "./types";

export const EXAMPLE_LAYOUTS: string[];
export const OTHER_GROUP: string;
export function toTitle(fileName: string): string;
export function toComponentName(folder: string): string;
export function compareGroups(a: string, b: string): number;
export function withoutTitle(source: string): string;
export function firstParagraphOf(markdown: string): string | undefined;
export function summaryOf(blocks: ReadmeBlock[]): string | undefined;
export function parseDocPage(source: string, fileName: string): DocPage;
export function parseComponentReadme(readme: string): ComponentReadme;
