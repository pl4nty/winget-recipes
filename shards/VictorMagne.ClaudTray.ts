export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Victor-Magne',
		repo: 'claudtray',
	},
	urls: [
		'https://github.com/Victor-Magne/claudtray/releases/download/v{version}/ClaudTray-{version}-Setup.exe',
	],
});
