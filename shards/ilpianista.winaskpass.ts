export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ilpianista',
		repo: 'winaskpass',
	},
	urls: [
		'https://github.com/ilpianista/winaskpass/releases/download/{github.rawTag}/winaskpass.exe',
	],
});
