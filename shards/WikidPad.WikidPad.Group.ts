export default {
	// WikidPad releases (mostly GitHub prereleases) are tagged WikidPad-<major>-<minor>-<pre> (WikidPad-2-3-rc02),
	// and upstream writes the version as <major>.<minor><pre> (2.3rc02), the installer name the vendor uses.
	// Alphas belong to WikidPad.WikidPad.Alpha.
	'WikidPad.WikidPad': defineShard({
		strategy: async () => {
			const release = await Anthelion.getLatestRelease({
				owner: 'WikidPad',
				repo: 'WikidPad',
				kind: 'all',
				tagRegex: /^WikidPad-(?!.*alpha)/,
			});
			const parts = /^WikidPad-(\d+(?:-\d+)*?)(?:-([a-z]+\d*))?$/.exec(release.rawTag);
			if (!parts) throw new Error(`Unexpected WikidPad tag ${release.rawTag}`);
			const version = `${parts[1]!.replaceAll('-', '.')}${parts[2] ?? ''}`;

			return { version, data: { release } };
		},
		urls: ({ version, data: { release } }) => [
			`https://github.com/WikidPad/WikidPad/releases/download/${release.rawTag}/WikidPad-${version}.exe`,
		],
	}),
	'WikidPad.WikidPad.Alpha': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'WikidPad',
			repo: 'WikidPad',
			method: 'api-list',
			kind: 'prerelease',
			tagRegex: /^WikidPad-(?=\d+-\d+-alpha\d+$)/,
		},
		version: '{github.title|WikidPad |}',
	}),
};
