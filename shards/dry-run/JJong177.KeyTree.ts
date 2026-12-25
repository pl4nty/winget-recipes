export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JJong177',
		repo: 'KeyTree',
	},
	urls: ['https://github.com/JJong177/KeyTree/releases/download/v{version}/KeyTree-Setup.exe'],
});
