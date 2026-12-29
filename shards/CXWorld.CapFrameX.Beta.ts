// Beta releases are tagged vX.Y.Z_beta, and the four-part package version is only in the asset names.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'CXWorld',
			repo: 'CapFrameX',
			kind: 'prerelease',
		});

		const installer = release.assets.find((asset) =>
			/^CapFrameX_\d+(?:\.\d+)+_Beta_Installer\.zip$/i.test(asset.name),
		);
		const portable = release.assets.find((asset) =>
			/^CapFrameX_\d+(?:\.\d+)+_Beta_Portable\.zip$/i.test(asset.name),
		);
		if (!installer || !portable)
			throw new Error(`Missing beta installer or portable archive in ${release.rawTag}`);
		const version = Anthelion.match(
			installer.name,
			/^CapFrameX_(\d+(?:\.\d+)+)_Beta_Installer\.zip$/i,
		).groups[0];

		return { version, data: { installer, portable } };
	},
	urls: ({ data: { installer, portable } }) => [
		{ url: installer.browser_download_url, overrides: { Architecture: 'x64' } },
		{ url: portable.browser_download_url, overrides: { Architecture: 'x64' } },
	],
});
