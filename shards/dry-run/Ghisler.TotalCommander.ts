export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.ghisler.com/ddownload.htm',
		regex: /tcmd(\d+)x32\.exe/i,
	},
	urls: [
		'https://totalcommander.ch/{version}/tcmd{version}x32.exe',
		'https://totalcommander.ch/{version}/tcmd{version}x64.exe',
	],
});
