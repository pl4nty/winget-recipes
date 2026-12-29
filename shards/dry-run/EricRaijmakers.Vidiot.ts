export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/vidiot/rss',
		regex: /\/files\/Vidiot-(\d+(?:\.\d+)+)-win64\.exe/i,
	},
	urls: ['https://sourceforge.net/projects/vidiot/files/Vidiot-{version}-win64.exe/download'],
});
