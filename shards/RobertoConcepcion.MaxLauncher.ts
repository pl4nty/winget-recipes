export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'maxlauncher',
		file: 'maxlauncher_{version}_setup.exe',
	},
	urls: [
		'https://sourceforge.net/projects/maxlauncher/files/MaxLauncher/{version}/maxlauncher_{version}_setup.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sourceforge.net/p/maxlauncher/news/',
	},
});
