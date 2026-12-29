export default defineShard({
	strategy: async () => {
		// Each release holds every patch build of its minor version.
		const { rawTag, assets } = await Anthelion.getLatestRelease({
			owner: 'WindowTop',
			repo: 'WindowTop-App',
		});
		const builds = assets.flatMap((asset) => {
			const match = /^WindowTop\.(\d+\.\d+\.\d+)\.(x64|arm64)\.-\.(setup\.exe|portable\.zip)$/.exec(
				asset.name,
			);
			return match ? [{ version: match[1], url: asset.browser_download_url }] : [];
		});
		const version = builds
			.map((build) => build.version)
			.sort(Anthelion.compareVersions)
			.at(-1);
		if (!version) throw new Error('No WindowTop installers found');

		return { version, data: { builds, rawTag } };
	},
	urls: ({ version, data: { builds } }) =>
		builds
			.filter((build) => build.version === version)
			.map(({ url }) =>
				url.endsWith('.zip') ? { url, nestedInstallerMatches: ['WindowTop.exe'] } : url,
			),
	releaseNotes: ({ data: { rawTag } }) => ({
		releaseNotesUrl: `https://github.com/WindowTop/WindowTop-App/releases/tag/${rawTag}`,
	}),
});
