export default defineShard({
	strategy: async () => {
		const feed = await Anthelion.ky(
			'https://downloads.nordcdn.com/apps/windows/meta/NordLockerEvolution/latest/update_x64.xml',
		).text();
		const channel = feed.slice(feed.search(/<channel[^>]*name="default"/));
		const {
			groups: [link, version],
		} = Anthelion.match(channel, /(https:[^"<\s]+\/(\d+(?:\.\d+)+)\/NordLockerSetup_x64\.exe)/);

		return { version, data: { links: [link] } };
	},
	urls: ({ data: { links } }) => links,
});
