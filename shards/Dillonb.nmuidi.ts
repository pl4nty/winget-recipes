export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dillonb',
		repo: 'nmuidi',
	},
	urls: ['https://github.com/Dillonb/nmuidi/releases/download/{github.rawTag}/nmuidi.exe'],
});
