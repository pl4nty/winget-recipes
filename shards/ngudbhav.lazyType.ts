export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ngudbhav',
		repo: 'lazyType',
	},
	urls: ['https://github.com/ngudbhav/lazyType/releases/download/{github.rawTag}/Setupx64.exe'],
});
