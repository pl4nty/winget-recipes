export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://aka.ms/cosmosdb-emulator'],
		regex: /azure-cosmosdb-emulator-(\d+(?:\.\d+)+)/i,
	},
});
