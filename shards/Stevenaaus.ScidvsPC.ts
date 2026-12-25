export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'scidvspc',
		file: 'Scid%20vs%20PC-{version}.exe',
	},
	urls: [
		'https://sourceforge.net/projects/scidvspc/files/windows/Scid%20vs%20PC-{version}.exe/download',
		'https://sourceforge.net/projects/scidvspc/files/windows-64bit/Scid%20vs%20PC-{version}.x64.exe/download',
	],
});
