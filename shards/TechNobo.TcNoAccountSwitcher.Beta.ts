export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'TCNOco',
		repo: 'TcNo-Acc-Switcher',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/TCNOco/TcNo-Acc-Switcher/releases/download/v{version}/TcNo.Account.Switcher.Installer.exe',
	],
});
