// The prerelease always has the tag "beta" and the same asset names, so the asset hashes are the state.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'fxsound2',
			repo: 'fxsound-app',
			kind: 'prerelease',
		});
		const assets = ['fxsound_setup.arm64.exe', 'fxsound_setup.exe'].map((name) => {
			const asset = release.assets.find((asset) => asset.name === name);
			if (!asset?.digest) throw new Error(`No ${name} with a digest on ${release.rawTag}`);
			return asset;
		});

		return { version: { source: 'product' }, data: { assets } };
	},
	urls: ({ data: { assets } }) => assets.map((asset) => asset.browser_download_url),
	state: ({ data: { assets } }) => assets.map((asset) => asset.digest).join(' '),
	replace: true,
});
