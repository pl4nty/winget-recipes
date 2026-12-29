export default defineShard({
	strategy: async () => {
		const url = 'https://saturnpcb.com/thank-you-pcb-toolkit/';
		const page = await Anthelion.ky(url).text();
		const links = [/(https:[^"]+Setup_MSI\.msi)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /_V([\d.]+)_Setup/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
