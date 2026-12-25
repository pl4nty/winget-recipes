export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'plum-221',
		repo: 'markeep-releases',
	},
	urls: [
		'https://github.com/plum-221/markeep-releases/releases/download/{github.rawTag}/Markeep-Setup-{version}.exe',
	],
});
