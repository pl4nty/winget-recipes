// winget-pkgs includes the build number (1.9.11_2007), which only the Windows setup's name carries.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({ owner: 'authpass', repo: 'authpass' });
		const asset = release.assets.find((a) =>
			/^AuthPass-setup-\d+(?:\.\d+)*_\d+\.exe$/.test(a.name),
		);
		if (!asset)
			throw new Error(`No AuthPass-setup-<version>_<build>.exe asset on ${release.rawTag}`);
		const version = asset.name.replace(/^AuthPass-setup-/, '').replace(/\.exe$/, '');

		return { version, data: { asset, release } };
	},
	urls: ({ data: { asset } }) => [
		{ url: asset.browser_download_url, overrides: { Architecture: 'x64' } },
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'authpass',
		repo: 'authpass',
		tag: release.rawTag,
		cleanup: false,
	}),
});
