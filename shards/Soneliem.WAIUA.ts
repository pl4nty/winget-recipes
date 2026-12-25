export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Soneliem',
		repo: 'WAIUA',
	},
	urls: ['https://github.com/Soneliem/WAIUA/releases/download/{github.rawTag}/WAIUA.exe'],
});
