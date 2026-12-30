export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.selur.de/downloads',
		regex: /Hybrid_(?<version>\d+\.\d+\.\d+)(?<build>[.\d]*)_SETUP\.exe/i,
	},
	urls: ['https://www.selur.de/files/hybrid_downloads/Hybrid_{version}{captures.build}_SETUP.exe'],
});
