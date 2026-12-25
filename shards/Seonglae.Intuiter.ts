export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'seonglae',
		repo: 'intuiter',
	},
	urls: ['https://github.com/seonglae/intuiter/releases/download/{github.rawTag}/Intuiter.exe'],
});
