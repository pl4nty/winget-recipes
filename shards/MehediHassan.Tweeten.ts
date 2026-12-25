export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MehediH',
		repo: 'Tweeten',
	},
	urls: ['https://github.com/MehediH/Tweeten/releases/download/{github.rawTag}/TweetenSetup.exe'],
});
