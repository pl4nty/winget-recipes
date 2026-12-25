// Each MCX Studio release has a directory under nightly/release/ (v2025.10/, v2026/, ...) holding
// the Windows installer. Package versions keep the leading "v" used by the installer file name.
const base = 'https://mcx.space/nightly/release/';

function latest(values: string[]) {
	return [...new Set(values)].sort(Anthelion.compareVersions).at(-1);
}

export default defineShard({
	strategy: async () => {
		const listing = await Anthelion.ky(base, { timeout: 60_000 }).text();
		const release = latest([...listing.matchAll(/href="v(\d+(?:\.\d+)*)\/"/g)].map(([, v]) => v!));
		if (!release) {
			throw new Error('No MCX Studio release directory found');
		}

		const directory = `${base}v${release}/`;
		const files = await Anthelion.ky(directory, { timeout: 60_000 }).text();
		const installers = new Map(
			[
				...files.matchAll(/href="(MCXStudio-(?:windows-x64-)?v(\d+(?:\.\d+)*)-installer\.exe)"/g),
			].map(([, file, v]) => [v!, file!]),
		);
		const fileVersion = latest([...installers.keys()]);
		if (!fileVersion) {
			throw new Error(`No Windows installer found in ${directory}`);
		}

		return { version: fileVersion, data: { directory, installers, fileVersion, release } };
	},
	version: ({ data: { fileVersion } }) => `v${fileVersion}`,
	urls: ({ data: { directory, installers, fileVersion } }) => [
		`${directory}${installers.get(fileVersion)}`,
	],
	releaseNotes: ({ data: { release } }) => ({
		releaseNotesUrl: `https://mcx.space/wiki/index.cgi?Doc/ReleaseNotes/v${release}`,
	}),
});
