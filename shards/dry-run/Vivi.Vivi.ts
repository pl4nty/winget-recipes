export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://api.vivi.io/windows'],
		regex: /ViviSetup-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.vivi.io/app/ViviSetup-{version}.msi',
		'https://downloads.vivi.io/app/ViviSetup64-{version}.msi',
	],
});
