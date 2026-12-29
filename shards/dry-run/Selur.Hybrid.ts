export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.selur.de/downloads',
		regex: /Hybrid_(\d+(?:\.\d+)+)\.1_SETUP\.exe/i,
	},
	urls: ['https://www.selur.de/files/hybrid_downloads/Hybrid_{version}.1_SETUP.exe'],
});
