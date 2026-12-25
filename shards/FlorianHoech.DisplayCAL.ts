export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'dispcalgui',
		file: 'DisplayCAL-{version}-Setup.exe',
	},
	urls: [
		'https://sourceforge.net/projects/dispcalgui/files/release/{version}/DisplayCAL-{version}-Setup.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://displaycal.net/CHANGES.html',
	},
});
