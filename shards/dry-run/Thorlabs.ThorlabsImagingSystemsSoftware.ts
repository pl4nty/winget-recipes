export default defineShard({
	strategy: async () => {
		const url = 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=ThorCam';
		const page = await Anthelion.ky(url).text();
		const links = [
			/(https:[^<]+thorlabs-scientific-imaging-software-x86\.exe)/i,
			/(https:[^<]+thorlabs-scientific-imaging-software-x64\.exe)/i,
		].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
