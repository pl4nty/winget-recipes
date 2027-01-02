export default defineShard({
	strategy: 'page-match',
	version: { source: 'product' },
	pageMatch: {
		url: 'https://www.convectiva.com/',
		regex: /(?<url>[^"'\s<>]*RMCSetup\.exe)/i,
	},
	urls: ['{captures.url}'],
	state: { source: 'value', value: '{version}' },
});
