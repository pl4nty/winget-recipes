export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'harbour-project',
		file: 'harbour-{version}-win.exe',
	},
	urls: [
		'https://sourceforge.net/projects/harbour-project/files/binaries-windows/{version}/harbour-{version}-win.exe/download',
	],
});
