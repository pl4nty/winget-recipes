export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'ultradefrag',
		file: 'ultradefrag-{version}.bin.amd64.exe',
	},
	urls: [
		'https://sourceforge.net/projects/ultradefrag/files/stable-release/{version}/ultradefrag-{version}.bin.amd64.exe/download',
		'https://sourceforge.net/projects/ultradefrag/files/stable-release/{version}/ultradefrag-{version}.bin.i386.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sourceforge.net/p/ultradefrag/code/HEAD/tree/trunk/src/HISTORY.TXT',
	},
});
