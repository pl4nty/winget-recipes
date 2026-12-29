// The tag (v1.0.0-rc1) lacks the build number of the installer (1.0.0.39). komac detects
// the setup as x86, but winget-pkgs lists the same file as x64.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'Kittyfisto',
			repo: 'Tailviewer',
			assetRegex: new RegExp(String.raw`^Tailviewer-setup-[\d.]+\.exe$`, 'i'),
		});

		return { version: { source: 'product' }, data: { release } };
	},
	urls: ({ data: { release } }) =>
		release.urls().map((url) => ({ url, overrides: { Architecture: 'x64' as const } })),
});
