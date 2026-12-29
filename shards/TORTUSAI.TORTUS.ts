export default defineShard({
	strategy: async () => {
		const url = 'https://tortus.ai/download/';
		const page = await Anthelion.ky(url).text();
		const links = [/href="(https:[^"]+_x64-setup\.exe)"/i, /href="(https:[^"]+\.msi)"/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /TORTUS_([\d.]+)_/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
