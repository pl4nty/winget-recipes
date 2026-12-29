export default defineShard({
	strategy: async () => {
		const url = 'https://www.hovercam.com/flex11';
		const page = await Anthelion.ky(url).text();
		const links = [/href="([^"]*HoverCam-Flex11\.msi)"/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
