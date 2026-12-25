export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'h2depot',
		repo: 'clipls',
	},
	urls: ['https://github.com/h2depot/clipls/releases/download/{github.rawTag}/clipls.exe'],
});
