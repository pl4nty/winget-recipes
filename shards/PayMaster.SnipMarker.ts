export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'file',
	},
	pageMatch: {
		url: 'https://snipmarker.com/download',
		regex: /(?<link>https?:[^"'\s<>]*?SnipMarker-[\d._-]+\.exe)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://snipmarker.com/whats-new',
	},
});
