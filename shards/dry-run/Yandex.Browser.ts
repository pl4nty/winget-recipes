export default defineShard({
	strategy: async () => {
		const feed = await Anthelion.ky(
			'https://api.browser.yandex.com/update-info/browser/int/win-int.rss?version=24.4.4.1168&custo=yes&manual=yes',
		).text();
		const {
			groups: [build],
		} = Anthelion.match(feed, /\/(\d+(?:_\d+){4})/);

		return {
			version: build.split('_').slice(0, 4).join('.'),
			data: { links: [`https://download.cdn.yandex.net/browser/int/${build}/en/Yandex.exe`] },
		};
	},
	urls: ({ data: { links } }) => links,
});
