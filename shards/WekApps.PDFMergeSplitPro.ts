export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.wekapps.com/download.html',
		regex: /eVersion":\s*"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.wekapps.com/download/pdf-merge-split-pro_setup.exe'],
	replace: true,
});
