export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quantm-app',
		repo: 'Quantm',
	},
	urls: [
		'https://github.com/quantm-app/Quantm/releases/download/v{version}/Quantm-Setup-{version}.exe',
	],
});
