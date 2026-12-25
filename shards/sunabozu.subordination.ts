export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sunabozu',
		repo: 'subordination',
	},
	urls: [
		'https://github.com/sunabozu/subordination/releases/download/{github.rawTag}/subordination-Setup-{version}.exe',
	],
});
