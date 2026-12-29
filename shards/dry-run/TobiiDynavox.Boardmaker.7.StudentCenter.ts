export default defineShard({
	strategy: async () => {
		const { extendedDownloadLinks } = await Anthelion.ky(
			'https://api.boardmakerservices.com/api/products/studentCenter/current?locale=en',
			{ headers: { 'X-API-Version': '3.0' } },
		).json<{
			extendedDownloadLinks: Array<{ operatingSystem: number; version: string; url: string }>;
		}>();
		const release = extendedDownloadLinks.find(({ operatingSystem }) => operatingSystem === 5)!;

		return {
			version: Anthelion.match(release.version, /^(7(?:\.\d+)+)/).groups[0],
			data: { links: [release.url] },
		};
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
