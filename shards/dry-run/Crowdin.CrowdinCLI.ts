export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crowdin',
		repo: 'crowdin-cli',
	},
	urls: ['https://github.com/crowdin/crowdin-cli/releases/download/{version}/crowdin.exe'],
});
