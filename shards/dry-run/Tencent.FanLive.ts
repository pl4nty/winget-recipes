export default defineShard({
	strategy: async () => {
		const url = 'https://y.qq.com/download/download.js';
		const page = await Anthelion.ky(url).text();
		const links = [/(https:[^"]+FanLive_Installer_[\d.]+\.exe)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /_([\d.]+)\.exe/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
