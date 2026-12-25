export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'erez-c137',
		repo: 'NetSpeedTray',
	},
	urls: [
		'https://github.com/erez-c137/NetSpeedTray/releases/download/v{version}/NetSpeedTray-{version}-x64-Setup.exe',
	],
});
