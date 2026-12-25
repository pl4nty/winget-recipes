export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Arroxy',
		repo: 'Arroxy',
	},
	urls: ['https://github.com/Arroxy/Arroxy/releases/download/v{version}/Arroxy-win-x64-Setup.exe'],
});
