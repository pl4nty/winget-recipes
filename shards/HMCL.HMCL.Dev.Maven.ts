export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://repo1.maven.org/maven2/org/glavo/hmcl/hmcl-dev/3.5.0.214/',
		regex: /(?<link>[^"'\s<>]*?hmcl-dev-[\d._-]+\.exe)/i,
	},
	urls: ['https://repo1.maven.org/maven2/org/glavo/hmcl/hmcl-dev/3.5.0.214/{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
