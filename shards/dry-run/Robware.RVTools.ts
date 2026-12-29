export default defineShard({
	strategy: async () => {
		const url = 'https://www.dell.com/en-us/shop/vmware/sl/rvtools';
		const page = await Anthelion.ky(url).text();
		const links = [/(https:\/\/downloads\.dell\.com\/rvtools\/rvtools[\d.]+\.msi)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /rvtools([\d.]+)\.msi/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
