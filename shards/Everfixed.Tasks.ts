export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://everfixed.app/download',
		regex: /(?<link>https?:[^"'\s<>]*?Everfixed\.Tasks-win-Setup\.exe)/i,
	},
	urls: [{ url: '{captures.link}', overrides: { Architecture: 'x64' } }],
	state: {
		source: 'value',
		value: '{version}',
	},
});
