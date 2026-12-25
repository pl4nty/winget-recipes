export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'herm1t0',
		repo: 'ReKey',
	},
	urls: ['https://github.com/herm1t0/ReKey/releases/download/{github.rawTag}/ReKey.msi'],
});
