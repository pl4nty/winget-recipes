export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'betyourluck',
		repo: 'AppPromoVideo',
	},
	urls: [
		'https://github.com/betyourluck/AppPromoVideo/releases/download/{github.rawTag}/AppPromoVideo_{version}_x64_en-US.msi',
		'https://github.com/betyourluck/AppPromoVideo/releases/download/{github.rawTag}/AppPromoVideo_{version}_x64-setup.exe',
	],
});
