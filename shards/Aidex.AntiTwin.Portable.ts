export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.aidex.de/software/antitwin/download.html',
		regex: /<b>Version (?<version>\d+\.\d+[a-z]?)<\/b> vom/i,
	},
	urls: ['https://www.aidex.de/software/antitwin/AntiTwin.exe'],
});
