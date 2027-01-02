export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.creality.com/pages/download-software',
		regex:
			/(?<url>https:\/\/file2-cdn\.creality\.com\/file\/[^\/"]+\/CrealityScan_win_(?<version>4(?:\.\d+)+)\.exe)/i,
	},
	urls: ['{captures.url}'],
});
