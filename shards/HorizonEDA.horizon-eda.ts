export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'horizon-eda',
		repo: 'horizon',
	},
	urls: [
		'https://github.com/horizon-eda/horizon/releases/download/{github.rawTag}/horizon-eda-{version}-x64.msi',
	],
});
