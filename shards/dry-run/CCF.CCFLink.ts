export default defineShard({
	strategy: async () => {
		const url = 'https://www.ccf.org.cn/CCFLink/';
		const page = await Anthelion.ky(url).text();
		const links = [/href="([^"]*CCFLink_v[\d.]+\.exe)"/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);

		const {
			groups: [version, build],
		} = Anthelion.match(links[0]!, /_v(\d+\.\d+\.\d+)\.(\d+)\.exe/i);

		return { version: `${version}-Release.${build}`, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
