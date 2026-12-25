export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'tinycad',
		file: 'TinyCAD_{version}.exe',
	},
	urls: [
		'https://sourceforge.net/projects/tinycad/files/Official%20Release/{version}/TinyCAD_{version}.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sourceforge.net/projects/tinycad/files/Official%20Release/{version}/',
	},
});
