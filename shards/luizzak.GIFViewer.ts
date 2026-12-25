export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'gifviewer',
		file: 'gifviewer_{version}_setup.exe',
	},
	urls: [
		'https://sourceforge.net/projects/gifviewer/files/Releases/GIF%20Viewer%20{version}/bin/gifviewer_{version}_setup.exe/download',
	],
});
