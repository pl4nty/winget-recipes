export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ch41ned',
		repo: 'portkill',
	},
	urls: ['https://github.com/ch41ned/portkill/releases/download/{github.rawTag}/portkill.exe'],
});
