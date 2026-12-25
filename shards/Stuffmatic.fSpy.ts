export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'perarnia',
		repo: 'fSpy',
	},
	urls: ['https://github.com/perarnia/fSpy/releases/download/v{version}/fspy-setup-{version}.exe'],
});
