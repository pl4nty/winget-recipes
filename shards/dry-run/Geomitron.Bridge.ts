export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Geomitron',
		repo: 'Bridge',
	},
	urls: [
		'https://github.com/Geomitron/Bridge/releases/download/v{version}/Bridge-Setup-{version}.exe',
	],
});
