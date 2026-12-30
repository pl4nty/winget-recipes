export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pdq.com/releases/',
		regex: /deploy-inventory\/Deploy_(?<version>\d+(?:\.\d+)+)\.exe/,
	},
	urls: ['https://services.pdq.com/download/deploy-inventory/Deploy_{version}.exe'],
});
