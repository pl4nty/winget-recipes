export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'kmeleon',
		file: 'K-Meleon{version}.exe',
	},
	urls: [
		'https://sourceforge.net/projects/kmeleon/files/k-meleon/{version}/K-Meleon{version}.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'http://kmeleonbrowser.org/wiki/ReleaseNotes',
	},
});
