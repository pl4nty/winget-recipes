export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TCNOco',
		repo: 'TcNo-Acc-Switcher',
	},
	urls: [
		'https://github.com/TCNOco/TcNo-Acc-Switcher/releases/download/{github.rawTag}/TcNo.Account.Switcher.-.Installer_{version}.exe',
	],
});
