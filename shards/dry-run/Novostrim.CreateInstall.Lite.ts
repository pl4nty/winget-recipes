export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.createinstall.com/downloads/update.ini',
		regex: /version=(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.createinstall.com/downloads/cil-setup.{version}.exe'],
});
