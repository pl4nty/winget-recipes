// Releases are tagged with two-part versions (v1.7), but winget-pkgs uses three parts
// (1.7.0).
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'zodiacon',
			repo: 'AllTools',
		});
		const parts = release.version.split('.');
		const version = parts.length === 2 ? `${release.version}.0` : release.version;

		return { version, data: { release } };
	},
	urls: ({ data: { release } }) => [
		`https://github.com/zodiacon/AllTools/releases/download/${release.rawTag}/PavelTools.msi`,
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'zodiacon',
		repo: 'AllTools',
		tag: release.rawTag,
	}),
});
