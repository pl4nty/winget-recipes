export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'file',
	},
	pageMatch: {
		url: 'https://inputfixer.com/download',
		regex: /(?<link>https?:[^"'\s<>]*?InputFixer-[\d._-]+\.exe)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://inputfixer.com/whats-new',
	},
});
