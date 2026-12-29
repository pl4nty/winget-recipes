export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://vokeline.com/download').text();
		const {
			groups: [tag, version],
		} = Anthelion.match(
			page,
			/(<a[^>]*download="[^"]*?-([\d.]+)-windows-x86_64-setup\.exe"[^>]*>)/,
		);
		const {
			groups: [link],
		} = Anthelion.match(tag, /href="([^"]+)"/);

		return { version, data: { links: [new URL(link, 'https://vokeline.com').href] } };
	},
	urls: ({ data: { links } }) => links,
});
