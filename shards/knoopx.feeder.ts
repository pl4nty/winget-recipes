export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'knoopx',
		repo: 'feeder',
	},
	urls: [
		'https://github.com/knoopx/feeder/releases/download/{github.rawTag}/Feeder-Setup-{version}.exe',
	],
});
