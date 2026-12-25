export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cleverdatagr',
		repo: 'sift-agent',
	},
	urls: ['https://github.com/cleverdatagr/sift-agent/releases/download/{github.rawTag}/sift.exe'],
});
