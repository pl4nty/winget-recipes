export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AmmaarBakshi',
		repo: 'paimon',
	},
	urls: ['https://github.com/AmmaarBakshi/paimon/releases/download/{github.rawTag}/paimon.exe'],
});
