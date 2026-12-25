export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'goatcorp',
		repo: 'FFXIVQuickLauncher',
	},
	urls: [
		'https://github.com/goatcorp/FFXIVQuickLauncher/releases/download/{github.rawTag}/XIVLauncher-win-Setup.exe',
	],
});
