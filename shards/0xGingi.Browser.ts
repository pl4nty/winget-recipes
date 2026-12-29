// The installer is released in 0xgingi-browser and the portable zip in 0xgingi-browser-windows
// under the same tag; asset names carry an unpredictable build suffix (e.g. -1.1).
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: '0xGingi',
			repo: '0xgingi-browser',
			useLatestEndpoint: true,
			assetRegex: /_installer\.exe$/i,
		});
		const portable = await Anthelion.getReleaseByTag({
			owner: '0xGingi',
			repo: '0xgingi-browser-windows',
			tag: release.rawTag,
		});
		const installer = release.assets.find((asset) => /_installer\.exe$/i.test(asset.name));
		const zip = portable.assets.find((asset) => /_windows\.zip$/i.test(asset.name));
		if (!installer || !zip)
			throw new Error(`0xgingi-browser ${release.rawTag} is missing its installer or portable zip`);

		return { version: release.version, data: { installer, zip, release } };
	},
	urls: ({ data: { installer, zip } }) => [
		installer.browser_download_url,
		{ url: zip.browser_download_url, overrides: { Architecture: 'x64' } },
	],
	releaseNotes: ({ data: { release } }) => ({
		releaseNotesUrl: `https://github.com/0xGingi/0xgingi-browser-windows/releases/tag/${release.rawTag}`,
	}),
});
