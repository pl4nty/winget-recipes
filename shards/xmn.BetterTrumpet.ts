export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xammen',
		repo: 'BetterTrumpet',
	},
	urls: [
		'https://github.com/xammen/BetterTrumpet/releases/download/v{version}/BetterTrumpet-{version}-setup.exe',
	],
});
