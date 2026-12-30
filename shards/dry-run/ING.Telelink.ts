export default defineShard({
	strategy: async () => {
		const url =
			'https://api.www.ing.be/be/public/pagemodel?pageUrl=/en/business/payments/telelink-isabel';
		const page = await Anthelion.ky(url).text();
		const links = [/"(https:[^"]*Telelink[^"]*\.zip)"/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
