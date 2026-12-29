// Strem tags releases as 0.11.x05, but the version is the CI build number in the
// asset name (Strem-0.11.68-win-x64.zip), so read it from the release assets.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({ owner: 'strem-app', repo: 'strem' });
		const {
			captures: { version },
		} = Anthelion.match(
			release.assetNames().join('\n'),
			/^Strem-(?<version>\d+(?:\.\d+)+)-win-x64\.zip$/m,
			'No Strem Windows asset found',
		);

		return { version, data: { release } };
	},
	urls: ({ version, data: { release } }) =>
		release.urls().filter((url) => url.endsWith(`/Strem-${version}-win-x64.zip`)),
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'strem-app',
		repo: 'strem',
		tag: release.rawTag,
		cleanup: false,
	}),
});
