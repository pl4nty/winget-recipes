export default defineShard({
	strategy: async () => {
		const [release] = await Anthelion.ky(
			'https://ota.nvidia.com/release/available?product=GFN-win&version=2.0.47.119&channel=OFFICIAL&deviceId=0',
		).json<Array<{ version: string; download_url: string }>>();
		if (!release) throw new Error('No release');

		return { version: release.version, data: { links: [release.download_url] } };
	},
	urls: ({ data: { links } }) => links.map((url) => ({ url, overrides: { Architecture: 'x64' } })),
});
