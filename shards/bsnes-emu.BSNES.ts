export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getReleaseByTag({
			owner: 'bsnes-emu',
			repo: 'bsnes',
			tag: 'nightly',
		});
		const asset = release.assets.find(({ name }) => name === 'bsnes-windows.zip');
		if (!asset) throw new Error('No bsnes-windows.zip asset on the nightly release');

		return { version: asset.updated_at.slice(0, 10), data: { asset } };
	},
	urls: ({ data: { asset } }) => [asset.browser_download_url],
	replace: true,
});
