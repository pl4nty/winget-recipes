export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://onecommander.com/',
		regex: /onecommander\.com\/OneCommanderSetup(\d+(?:\.\d+)+)\.0\.msi/i,
	},
	urls: ['https://onecommander.com/OneCommanderSetup{version}.0.msi'],
});
