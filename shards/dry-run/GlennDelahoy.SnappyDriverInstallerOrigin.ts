export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.glenn.delahoy.com/downloads/sdio/changelog.txt',
		regex: /Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.glenn.delahoy.com/downloads/sdio/SDIO_{version}.zip'],
});
