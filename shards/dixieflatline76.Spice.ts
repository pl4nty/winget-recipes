export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dixieflatline76',
		repo: 'Spice',
	},
	urls: [
		'https://github.com/dixieflatline76/Spice/releases/download/{github.rawTag}/Spice-Setup-{version}-windows-amd64.exe',
	],
});
