export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Radekyspec',
		repo: 'StartLive',
	},
	urls: [
		'https://github.com/Radekyspec/StartLive/releases/download/{github.rawTag}/StartLive-win-Setup.exe',
	],
});
