/**
 * @fileoverview Syntax highlighting for the code the showcase shows: previews' source, and code blocks in READMEs
 * and docs. Its colours are GitHub's light and dark themes, not the system's tokens, so code reads the same in
 * every design system.
 */
import { Suspense, use, type CSSProperties } from "react";
import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

/** The languages a block can name, by every name it's usually given. */
const LANGUAGES: Record<string, string> = {
	tsx: "tsx",
	jsx: "tsx",
	ts: "typescript",
	typescript: "typescript",
	js: "typescript",
	javascript: "typescript",
	css: "css",
	json: "json",
	bash: "shellscript",
	sh: "shellscript",
	shell: "shellscript",
	zsh: "shellscript",
	md: "markdown",
	markdown: "markdown",
	html: "html",
};

const THEMES = { light: "github-light", dark: "github-dark" };

// Loaded once, on the first page that shows code; blocks show plain text until it's ready.
const highlighter = createHighlighterCore({
	themes: [import("shiki/themes/github-light.mjs"), import("shiki/themes/github-dark.mjs")],
	langs: [
		import("shiki/langs/tsx.mjs"),
		import("shiki/langs/typescript.mjs"),
		import("shiki/langs/css.mjs"),
		import("shiki/langs/json.mjs"),
		import("shiki/langs/shellscript.mjs"),
		import("shiki/langs/markdown.mjs"),
		import("shiki/langs/html.mjs"),
	],
	engine: createJavaScriptRegexEngine(),
});

function HighlightedCode({ code, lang }: { code: string; lang: string }) {
	const { tokens } = use(highlighter).codeToTokens(code, { lang, themes: THEMES, defaultColor: false });

	return (
		<code>
			{tokens.map((line, index) => (
				<span key={index}>
					{line.map((token, tokenIndex) => (
						<span key={tokenIndex} style={token.htmlStyle as CSSProperties}>
							{token.content}
						</span>
					))}
					{index < tokens.length - 1 && "\n"}
				</span>
			))}
		</code>
	);
}

/** A block of code, highlighted when its language is one the showcase knows, plain otherwise. */
export function CodeBlock({ code, language, className }: { code: string; language?: string; className?: string }) {
	const lang = language ? LANGUAGES[language.toLowerCase()] : undefined;
	const plain = <code>{code}</code>;

	return (
		<pre className={className ? `ds-code ${className}` : "ds-code"}>
			{lang ? (
				<Suspense fallback={plain}>
					<HighlightedCode code={code} lang={lang} />
				</Suspense>
			) : (
				plain
			)}
		</pre>
	);
}
