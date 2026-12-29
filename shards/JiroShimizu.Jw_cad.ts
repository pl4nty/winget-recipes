export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.jwcad.net/download.htm',
		regex: /https:\/\/www\.jwcad\.net\/download\/jww(?<build>\d+)\.exe/i,
	},
	version: {
		source: 'product',
	},
	urls: ['https://www.jwcad.net/download/jww{captures.build}.exe'],
	state: {
		source: 'value',
		value: '{captures.build}',
	},
});
