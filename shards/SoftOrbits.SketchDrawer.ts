export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.softorbits.net/stencil-maker-software/',
		regex: /(?<link>https?:[^"'\s<>]*?SketchDrawer\.exe)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
