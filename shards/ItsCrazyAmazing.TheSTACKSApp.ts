export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://windows.itscrazyamazing.com',
		regex: /(?<link>[^"'\s<>]*?The-STACKS-App-Setup-[\d._-]+\.exe)/i,
	},
	urls: ['https://windows.itscrazyamazing.com/{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
