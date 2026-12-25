export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'regard3d',
		file: 'Regard3D_{version}_Setup.exe',
	},
	urls: [
		'https://sourceforge.net/projects/regard3d/files/Regard3D/{version}/Regard3D_{version}_Setup.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sourceforge.net/projects/regard3d/files/Regard3D/{version}/',
	},
});
