export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'microsoft',
			repo: 'VisualTrueType',
			useLatestEndpoint: true,
			assetRegex: /^release_binary\.zip$/i,
		});
		const platform = await fetch(
			`https://raw.githubusercontent.com/microsoft/VisualTrueType/${release.rawTag}/src/Platform.h`,
		).then((response) => response.text());

		return {
			version: Anthelion.match(platform, /VTTVersionString\s+L"([^"]+)"/).groups[0],
			data: { release },
		};
	},
	urls: ({ data: { release } }) =>
		release.urls().map((url) => ({ url, nestedInstallerMatches: ['vttcompile.exe'] })),
});
