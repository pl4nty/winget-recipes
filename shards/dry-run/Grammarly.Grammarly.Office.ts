export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://download-office.grammarly.com/latest/GrammarlyAddInSetup.exe'],
});
