export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.passmark.com/products/sleeper/',
		regex: /[Vv](?<major>\d+\.\d+)(?:\.|[\s\S]{0,60}?[Bb]uild\s*)(?<build>\d+)/i,
	},
	version: '{captures.major}.{captures.build}',
	urls: ['https://www.passmark.com/downloads/sleeper.zip'],
	state: {
		source: 'response-header',
		url: 'https://www.passmark.com/downloads/sleeper.zip',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.passmark.com/products/sleeper/',
	},
	replace: true,
});
