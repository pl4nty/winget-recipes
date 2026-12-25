export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dxatlas.com/HamVna/',
		regex: />Ham VNA (?<version>\d+\.\d+)<\/font>/i,
	},
	urls: ['https://dxatlas.com/HamVna/Files/HamVna.zip'],
});
