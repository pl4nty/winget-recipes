export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky
			.post(
				'https://class-server.xiaoeknow.com/client/xe.big_class.client.check_version?sv=Windows&sw=0&dn=0',
			)
			.json<{ data: { url: string } }>();
		const feed = await Anthelion.ky(`${data.url}/latest.yml`).text();
		const {
			groups: [version],
		} = Anthelion.match(feed, /version: ([\d.]+)/);
		const {
			groups: [file],
		} = Anthelion.match(feed, /url: ['"]?([^'"\n]+)/);

		return { version, data: { links: [new URL(file, `${data.url}/`).href] } };
	},
	urls: ({ data: { links } }) => links,
});
