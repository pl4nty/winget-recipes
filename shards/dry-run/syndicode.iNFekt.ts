export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://infekt.ws/prog/CurrentVersion.txt',
		regex: /iNFekt-v(\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: ['https://syndicode.org/infekt/downloads/v{version}/iNFekt-v{version}-setup.exe'],
});
