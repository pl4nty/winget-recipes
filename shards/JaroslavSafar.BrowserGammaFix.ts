export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mrsaliericz',
		repo: 'browser-gamma-fix',
	},
	urls: [
		'https://github.com/mrsaliericz/browser-gamma-fix/releases/download/v{version}/BrowserGammaFix-win64.zip',
	],
});
