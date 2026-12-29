// The package version follows the game release (v0.56.2 is Beta-56-release-patch-2).
// The download is the vendor's unversioned updater link, as in the upstream manifest.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'Unvanquished',
			repo: 'Unvanquished',
		});

		const {
			groups: [minor, patch],
		} = Anthelion.match(release.rawTag, /^v?0\.(\d+)\.(\d+)$/);
		const version = `Beta-${minor}-release${patch === '0' ? '' : `-patch-${patch}`}`;

		return { version, data: { release } };
	},
	urls: [{ url: 'https://unvanquished.net/download/windows', overrides: { Architecture: 'x86' } }],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'Unvanquished',
		repo: 'Unvanquished',
		tag: release.rawTag,
	}),
});
