export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://bit-guardian.com/downloadpage/?pid=128',
		regex:
			/https:\/\/webcf\.bitdriverupdater\.com\/bitdrvupdt\/instlr\/build\/(\d+)\/bitdurtsetup\.exe/i,
	},
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://webcf.bitdriverupdater.com/bitdrvupdt/instlr/build/{version}/bitdurtsetup.exe',
			overrides: { Architecture: 'x64' },
		},
	],
	state: {
		source: 'value',
		value: '{version}',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.bitdriverupdater.com/',
	},
});
