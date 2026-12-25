export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Raicuparta',
		repo: 'rai-pal',
	},
	urls: ['https://github.com/Raicuparta/rai-pal/releases/download/v{version}/RaiPal.exe'],
});
