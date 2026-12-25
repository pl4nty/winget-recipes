export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'myqueuelol',
		repo: 'myqueue-app',
	},
	urls: ['https://github.com/myqueuelol/myqueue-app/releases/download/{github.rawTag}/MyQueue.exe'],
});
