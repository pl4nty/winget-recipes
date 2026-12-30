export default defineShard({
	strategy: async () => {
		const links = await Promise.all(
			['https://meeting.zoho.com/rooms?os=windows'].map(async (url) => {
				const response = await fetch(url, { redirect: 'manual' });
				const location = response.headers.get('location');
				if (!location) throw new Error(`No redirect from ${url}`);
				return new URL(location, url).href;
			}),
		);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /(\d+(?:\.\d+)+)\/ZohoMeetingRooms/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
