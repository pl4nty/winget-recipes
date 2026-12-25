export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bluewhackadoo',
		repo: 'RDPea',
	},
	urls: [
		'https://github.com/bluewhackadoo/RDPea/releases/download/v{version}/RDPea-Setup-{version}.exe',
	],
});
