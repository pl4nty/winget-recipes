export default defineShard({
	strategy: async () => {
		const url = 'https://onkyocaraudio.com/pages/software-download';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [/([^"'\s<>]*?x-me11-pc\.zip[^"'\s<>]*)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'product',
	},
	urls: ({ data: { links } }) => links,
	state: {
		source: 'value',
		value: '{version}',
	},
});
