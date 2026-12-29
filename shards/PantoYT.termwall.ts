export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PantoYT',
		repo: 'termwall',
	},
	urls: [
		'https://github.com/PantoYT/termwall/releases/download/v{version}/termwall-setup-{version}.exe',
	],
});
