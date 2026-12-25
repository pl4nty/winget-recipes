export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.netrust.net/resources/downloads/',
		regex: /\/downloads\/public\/nSign\/InstallnSign(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://www.netrust.net/downloads/public/nSign/InstallnSign{version}.zip'],
});
