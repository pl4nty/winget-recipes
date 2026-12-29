export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.advancedinstaller.com/downloads/updates.ini',
		regex: /(\d+(?:\.\d+)+)\/advinst\.msi/i,
	},
	urls: ['https://storage.advancedupdater.cloud/downloads/{version}/advinst.msi'],
});
