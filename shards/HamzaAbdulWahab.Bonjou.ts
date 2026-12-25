export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kodolabs-hq',
		repo: 'bonjou-cli',
	},
	urls: ['https://github.com/kodolabs-hq/bonjou-cli/releases/download/{github.rawTag}/bonjou.exe'],
});
