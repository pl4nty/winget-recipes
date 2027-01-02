export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ftpie.com',
		regex: /eVersion":\s*"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://ftpie.com/releases/FTPie-Setup-{version}.exe'],
});
