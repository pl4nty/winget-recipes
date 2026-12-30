export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Hashibutogarasu',
		repo: 'FirewallConsoleApp',
	},
	urls: [
		'https://github.com/Hashibutogarasu/FirewallConsoleApp/releases/download/{github.rawTag}/fwall.zip',
	],
});
