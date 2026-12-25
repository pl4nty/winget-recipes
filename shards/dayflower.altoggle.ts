export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dayflower',
		repo: 'altoggle',
	},
	urls: ['https://github.com/dayflower/altoggle/releases/download/{github.rawTag}/altoggle.exe'],
});
