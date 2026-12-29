export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://delivery.anywhere365.io/deployment/msteams/Anywhere365IntegratorSetup.msi'],
});
