export default defineShard({
	strategy: 'page-match',
	version: { source: 'product' },
	pageMatch: {
		url: 'https://www.resplendence.com/multimon',
		regex: /(?<url>[^"'\s<>]*MultiMonHome\.exe)/i,
	},
	urls: ['{captures.url}'],
	state: { source: 'value', value: '{version}' },
});
