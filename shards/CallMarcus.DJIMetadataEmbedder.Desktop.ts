export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CallMarcus',
		repo: 'dji-drone-metadata-embedder',
	},
	urls: [
		'https://github.com/CallMarcus/dji-drone-metadata-embedder/releases/download/{github.rawTag}/dji-metadata-embedder-setup-{version}.exe',
	],
});
