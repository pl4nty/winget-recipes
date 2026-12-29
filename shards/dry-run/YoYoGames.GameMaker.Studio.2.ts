export default defineShard({
	strategy: async () => {
		const feed = await Anthelion.ky('https://gms.yoyogames.com/update-win.rss').text();
		const link = [...feed.matchAll(/<enclosure[^>]*url="([^"]+)"/g)].at(-1)![1]!;
		const {
			groups: [version],
		} = Anthelion.match(link, /-(\d+(?:\.\d+)+)\.exe/);

		return { version, data: { links: [link] } };
	},
	urls: ({ data: { links } }) => links,
});
