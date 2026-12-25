export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PolyMC',
		repo: 'PolyMC',
	},
	urls: [
		'https://github.com/PolyMC/PolyMC/releases/download/{version}/PolyMC-Windows-Setup-amd64-{version}.exe',
	],
});
