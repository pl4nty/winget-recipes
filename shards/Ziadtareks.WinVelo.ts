export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ziadtareks',
		repo: 'WinVelo',
	},
	urls: [
		'https://github.com/Ziadtareks/WinVelo/releases/download/v{version}/WinVelo-v{version}-portable.zip',
	],
});
