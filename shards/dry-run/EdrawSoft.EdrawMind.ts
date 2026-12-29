export default defineShard({
	strategy: async () => {
		const installed = '11.0.0';
		const { data } = await Anthelion.ky
			.post('https://pc-api.300624.com/v2/product/batch-check-upgrade', {
				json: { platform: 'win_x64', versions: [{ pid: '5370', version: installed }] },
			})
			.json<{ data: Array<{ version: string; full: { url: string } }> }>();
		const [release] = data;
		if (!release) throw new Error('No release');

		return {
			version: release.version,
			data: { links: [release.full.url.replace('http:', 'https:').replace('upgrade', 'cbs_down')] },
		};
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links.map((url) => ({ url, overrides: { Architecture: 'x64' } })),
});
