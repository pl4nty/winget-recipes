export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tobya',
		repo: 'DocTo',
	},
	urls: ['https://github.com/tobya/DocTo/releases/download/v{version}/docto.exe'],
});
