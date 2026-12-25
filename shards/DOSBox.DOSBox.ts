export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'dosbox',
		file: 'DOSBox{version}-win32-installer.exe',
	},
	urls: [
		'https://sourceforge.net/projects/dosbox/files/dosbox/{version}/DOSBox{version}-win32-installer.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sourceforge.net/projects/dosbox/files/dosbox/{version}/',
	},
});
