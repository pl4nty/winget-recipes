export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IJHack',
		repo: 'QtPass',
	},
	urls: ['https://github.com/IJHack/QtPass/releases/download/{github.rawTag}/qtpass-{version}.exe'],
});
