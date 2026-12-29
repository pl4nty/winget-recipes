export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sjord',
		repo: 'checkmate',
	},
	urls: ['https://github.com/Sjord/checkmate/releases/download/{github.rawTag}/mp3checker.exe'],
});
