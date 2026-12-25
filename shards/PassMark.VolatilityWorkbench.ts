export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.osforensics.com/tools/volatility-workbench.html',
		regex: /[Vv](?<major>\d+\.\d+)(?:\.|[\s\S]{0,60}?[Bb]uild\s*)(?<build>\d+)/i,
	},
	version: '{captures.major}.{captures.build}',
	urls: [
		{
			url: 'https://www.osforensics.com/downloads/VolatilityWorkbench.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.osforensics.com/downloads/VolatilityWorkbench.zip',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.osforensics.com/tools/volatility-workbench.html',
	},
	replace: true,
});
