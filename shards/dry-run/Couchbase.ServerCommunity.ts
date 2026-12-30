export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://www.couchbase.com/downloads/').text();
		const {
			groups: [link],
		} = Anthelion.match(
			page.replaceAll('\\/', '/'),
			/(https:\/\/packages\.couchbase\.com\/releases\/[\d.]+\/couchbase-server-community_[\d.]+-windows_amd64\.msi)/,
		);

		return { version: link, data: { links: [link] } };
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
