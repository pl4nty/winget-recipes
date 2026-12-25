export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.passmark.com/products/rammon/',
		regex: /[Vv](?<major>\d+\.\d+)(?:\.|[\s\S]{0,60}?[Bb]uild\s*)(?<build>\d+)/i,
	},
	version: '{captures.major}.{captures.build}',
	urls: ['https://www.passmark.com/downloads/rammon.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.passmark.com/downloads/rammon.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.passmark.com/products/rammon/',
	},
	replace: true,
});
