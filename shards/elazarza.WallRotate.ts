export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elazarza',
		repo: 'wallrotate',
	},
	urls: ['https://github.com/elazarza/wallrotate/releases/download/{github.rawTag}/wallrotate.exe'],
});
