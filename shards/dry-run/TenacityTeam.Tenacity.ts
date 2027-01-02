export default defineShard({
	strategy: async () => {
		const { tag_name, assets } = await Anthelion.ky(
			'https://codeberg.org/api/v1/repos/tenacityteam/tenacity/releases/latest',
		).json<{ tag_name: string; assets: Array<{ name: string; browser_download_url: string }> }>();

		return {
			version: tag_name.replace(/^v/, ''),
			data: {
				links: assets
					.filter(({ name }) => name.endsWith('.exe'))
					.map(({ browser_download_url }) => browser_download_url),
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
