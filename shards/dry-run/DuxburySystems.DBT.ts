export default defineShard({
	strategy: async () => {
		const url = 'https://www.duxburysystems.com/product2.asp?product=DBT%20Win';
		const page = await Anthelion.ky(url).text();
		const links = [/href="([^"]*dbt-[^"]*\.msi)"/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
