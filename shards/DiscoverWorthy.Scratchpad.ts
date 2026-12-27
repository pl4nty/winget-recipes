export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://downloads.discoverworthy.com/scratchpad/latest.json',
		path: 'version',
	},
	urls: [
		{
			url: 'https://downloads.discoverworthy.com/scratchpad/DiscoverWorthy-Scratchpad-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		source: 'json',
		sourceUrl: 'https://downloads.discoverworthy.com/scratchpad/latest.json',
		path: 'notes',
		nestedSource: 'markdown',
		releaseNotesUrl: 'https://discoverworthy.com/scratchpad',
		cleanup: false,
	},
});
