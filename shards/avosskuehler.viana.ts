export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'avosskuehler',
		repo: 'viana',
	},
	version: {
		source: 'display',
	},
	urls: [
		'https://github.com/avosskuehler/viana/releases/download/{github.rawTag}/VianaNETSetup{github.rawTag|.|}.msi',
	],
	state: {
		source: 'value',
		value: '{github.rawTag}',
	},
});
