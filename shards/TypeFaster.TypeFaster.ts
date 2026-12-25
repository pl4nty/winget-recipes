export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'typefaster',
		file: 'TypeFaster-v{version}-install.exe',
	},
	urls: [
		'https://sourceforge.net/projects/typefaster/files/typefaster/{version}/TypeFaster-v{version}-install.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sourceforge.net/projects/typefaster/files/typefaster/{version}/',
	},
});
