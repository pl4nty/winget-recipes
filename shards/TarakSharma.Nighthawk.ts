export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'octavezero',
		repo: 'nighthawk',
	},
	urls: [
		'https://github.com/octavezero/nighthawk/releases/download/{github.rawTag}/nighthawkSetup-win-v{version}-x64.exe',
	],
});
