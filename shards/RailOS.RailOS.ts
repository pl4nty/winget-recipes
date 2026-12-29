// The package version keeps the release tag's leading v (v2.23.4), which Anthelion strips from detected versions.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'Railway-Op-Sim',
			repo: 'RailOS-Inno-Setup',
		});

		return { version: release.rawTag, data: { release } };
	},
	version: ({ data: { release } }) => release.rawTag,
	urls: ({ data: { release } }) => [
		`https://github.com/Railway-Op-Sim/RailOS-Inno-Setup/releases/download/${release.rawTag}/RailOS-x64.exe`,
		`https://github.com/Railway-Op-Sim/RailOS-Inno-Setup/releases/download/${release.rawTag}/RailOS-x86.exe`,
	],
});
