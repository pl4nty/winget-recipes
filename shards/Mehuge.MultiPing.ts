export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mehuge',
		repo: 'MultiPing',
		method: 'api-list',
		kind: 'all',
	},
	urls: ['https://github.com/Mehuge/MultiPing/releases/download/{github.rawTag}/MultiPing.exe'],
});
