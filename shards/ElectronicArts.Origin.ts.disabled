export default defineShard({
	strategy: 'page-match',
	version: { source: 'product' },
	pageMatch: {
		url: 'https://www.origin.com/nld/en-us/store/about',
		regex: /(?<url>[^"'\s<>]*OriginSetup\.exe)/i,
	},
	urls: ['{captures.url}'],
	state: { source: 'value', value: '{version}' },
});
