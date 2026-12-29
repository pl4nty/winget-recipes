export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.kilotonlabs.com/keycadence/',
		regex: /(?<link>[^"'\s<>]*?KeyCadence-Trial-win64\.zip)/i,
	},
	urls: ['https://www.kilotonlabs.com{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
