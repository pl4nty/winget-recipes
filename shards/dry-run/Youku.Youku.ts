export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pcclient.download.youku.com/iku-win-release/latest.yml',
		regex: /youkuclient_setup_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://pcclient.download.youku.com/iku-win-release/youkuclient_setup_{version}.exe'],
});
