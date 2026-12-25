export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GioNicolas',
		repo: 'catenary-releases',
	},
	urls: [
		'https://github.com/GioNicolas/catenary-releases/releases/download/{github.rawTag}/Catenary-Setup-{version}.exe',
	],
});
