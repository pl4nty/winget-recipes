export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aetherishq',
		repo: 'muralis',
	},
	urls: [
		'https://github.com/aetherishq/muralis/releases/download/{github.rawTag}/Muralis-Setup-{version}.exe',
	],
});
