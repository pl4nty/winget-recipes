export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zumoshi',
		repo: 'BrowserSelect',
	},
	urls: ['https://github.com/zumoshi/BrowserSelect/releases/download/{version}/BrowserSelect.exe'],
});
