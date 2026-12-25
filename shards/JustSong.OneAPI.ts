export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'songquanpeng',
		repo: 'one-api',
	},
	urls: ['https://github.com/songquanpeng/one-api/releases/download/{github.rawTag}/one-api.exe'],
});
