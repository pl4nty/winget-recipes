export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aakasheoran',
		repo: 'swiss',
	},
	urls: ['https://github.com/aakasheoran/swiss/releases/download/{github.rawTag}/swiss.exe'],
});
