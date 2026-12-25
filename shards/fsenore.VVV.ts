export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'vvvapp',
		file: 'VVV-{version}-Setup.exe',
	},
	urls: [
		'https://sourceforge.net/projects/vvvapp/files/VVV/{version}/VVV-{version}-Setup.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.fsoft.it/VVV/index.html',
	},
});
