export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nfdi4plants',
		repo: 'ARCCommander',
	},
	urls: ['https://github.com/nfdi4plants/ARCCommander/releases/download/{github.rawTag}/arc.exe'],
});
