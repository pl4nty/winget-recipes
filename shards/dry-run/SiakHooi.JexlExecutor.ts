export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'siakhooi',
		repo: 'jexl-executor',
	},
	urls: [
		'https://github.com/siakhooi/jexl-executor/releases/download/{version}/jexl-executor-{version}.msi',
	],
});
