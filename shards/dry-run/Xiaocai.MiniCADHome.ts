export default defineShard({
	strategy: async () => {
		const feeds = await Promise.all(
			[0, 1].map((bit) =>
				Anthelion.ky(`https://aec.pcw365.com/forceupdatenew.php?type=home&bit=${bit}`).text(),
			),
		);
		const links = feeds.map(
			(feed) => Anthelion.match(feed, /<updateExeUrl>http:([^<]+)</).groups[0],
		);

		return {
			version: Anthelion.match(feeds[1]!, /<curversionnow_name>([^<]+)</).groups[0],
			data: { links: links.map((link) => `https:${link}`) },
		};
	},
	urls: ({ data: { links } }) => links,
});
