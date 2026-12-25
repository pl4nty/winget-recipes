export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EpicGames',
		repo: 'raddebugger',
	},
	urls: ['https://github.com/EpicGames/raddebugger/releases/download/{github.rawTag}/raddbg.exe'],
});
