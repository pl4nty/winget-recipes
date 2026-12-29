export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://www.cocos.com/creator-download').text();
		const {
			groups: [link],
		} = Anthelion.match(
			page.replaceAll('\\u002F', '/'),
			/(https:\/\/download\.cocos\.com\/CocosDashboard\/[^"]+-win-\d+\.exe)/,
		);

		return { version: link, data: { links: [link] } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
