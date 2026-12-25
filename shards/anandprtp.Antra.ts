export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'anandprtp',
		repo: 'Antra',
	},
	urls: ['https://github.com/anandprtp/Antra/releases/download/{github.rawTag}/Antra.exe'],
});
