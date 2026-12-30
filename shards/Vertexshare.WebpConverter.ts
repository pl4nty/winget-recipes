export default defineShard({
	strategy: 'page-match',
	version: { source: 'product' },
	pageMatch: {
		url: 'https://anywebp.com/software.html',
		regex: /(?<url>[^"'\s<>]*webpconverter-win\.exe)/i,
	},
	urls: ['{captures.url}'],
	state: { source: 'value', value: '{version}' },
});
