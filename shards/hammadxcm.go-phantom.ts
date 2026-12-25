export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hammadxcm',
		repo: 'go-phantom',
	},
	urls: [
		'https://github.com/hammadxcm/go-phantom/releases/download/{github.rawTag}/phantom-windows.exe',
	],
});
