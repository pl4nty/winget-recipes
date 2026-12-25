export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'idk-arsh',
		repo: 'multiterm',
	},
	urls: ['https://github.com/idk-arsh/multiterm/releases/download/{github.rawTag}/MultiTerm.exe'],
});
