export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://microstockr.com/downloads/RELEASES',
		regex: /Microstockr-(?<version>\d+(?:\.\d+)+)-full\.nupkg/i,
	},
	urls: ['https://microstockr.com/downloads/MicrostockrSetup.exe'],
});
