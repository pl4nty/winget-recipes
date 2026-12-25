// Each product's VersionHistory.txt holds every version, so take only this version's section.
export const versionHistory =
	(product: string) =>
	async ({ version }: { version: string }) => {
		const releaseNotesUrl = `https://cjwdev.com/Software/${product}/VersionHistory.txt`;
		const history = await Anthelion.ky(releaseNotesUrl).text();
		const releaseNotes = Anthelion.htmlRegex`\nVersion ${version}[^\S\n]*\r?\n\s*([\s\S]*?)\s*(?=\nVersion |$)`.exec(history)?.[1];
		return releaseNotes ? { releaseNotes, releaseNotesUrl } : {};
	};
