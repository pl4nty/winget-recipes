export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AdventDevInc',
		repo: 'kudu',
	},
	urls: [
		'https://github.com/AdventDevInc/kudu/releases/download/{github.rawTag}/Kudu-Setup-{version}.exe',
	],
});
