export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://evoluent.com/download/update.json',
		regex: /EvoSetup-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://evoluent.com/download/EvoSetup-{version}.msi'],
});
