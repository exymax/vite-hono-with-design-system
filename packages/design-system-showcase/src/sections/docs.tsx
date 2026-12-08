/**
 * @fileoverview A docs file's page: the files in docs/foundations that aren't about one token group, docs/guidelines,
 * and every other folder in docs/, under its folder's name.
 */
import { withoutTitle } from "../../lib/readme";
import type { DocFile } from "../data";
import { Markdown, Page, SourcePath } from "../ui";

export function DocPage({ file, eyebrow }: { file: DocFile; eyebrow: string }) {
	return (
		<Page eyebrow={eyebrow} title={file.title}>
			<Markdown source={withoutTitle(file.source)} />
			<SourcePath path={file.path} />
		</Page>
	);
}
