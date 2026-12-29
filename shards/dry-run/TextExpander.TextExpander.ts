export default defineShard({
	strategy: async () => {
		const feed = await Anthelion.ky(
			'https://cgi.textexpander.com/appcast/TextExpander-Windows.xml',
		).text();
		const link = [...feed.matchAll(/<enclosure url="([^"]+)"/g)]
			.map((match) => match[1]!)
			.sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))[0]!;

		return {
			version: link,
			data: {
				links: [
					link,
					new URL('TextExpander_x86.msi', link).href,
					new URL('TextExpander_x64.msi', link).href,
				],
			},
		};
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
