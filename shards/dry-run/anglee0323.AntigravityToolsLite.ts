export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'anglee0323',
		repo: 'agy-switch',
	},
	urls: [
		'https://github.com/anglee0323/agy-switch/releases/download/v{version}/agy-switch-{version}-windows-x64-setup.exe',
	],
});
