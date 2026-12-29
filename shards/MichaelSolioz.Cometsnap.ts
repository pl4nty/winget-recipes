export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mike-risky',
		repo: 'cometsnap',
	},
	urls: [
		'https://github.com/mike-risky/cometsnap/releases/download/v{version}/Cometsnap-Setup-x64.exe',
		'https://github.com/mike-risky/cometsnap/releases/download/v{version}/Cometsnap-Setup-arm64.exe',
	],
});
