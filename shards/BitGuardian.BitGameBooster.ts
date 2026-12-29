export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bitgamebooster.com/',
		regex:
			/https:\/\/webcf\.bitgamebooster\.com\/bitgamebooster\/instlr\/build\/(\d+)\/bitgbstsetup\.exe/i,
	},
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://webcf.bitgamebooster.com/bitgamebooster/instlr/build/{version}/bitgbstsetup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	state: {
		source: 'value',
		value: '{version}',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.bitgamebooster.com/',
	},
});
