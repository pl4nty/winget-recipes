export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hfrelectronics.com/',
		regex: /ZeusSetup(\d+\.\d+\.\d+)\.msi/i,
	},
	urls: ['https://www.hfrelectronics.com/files/ZeusSetup{version}.msi'],
});
