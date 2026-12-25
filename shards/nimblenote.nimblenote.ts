export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nimblenote',
		repo: 'nimblenote',
	},
	urls: [
		'https://github.com/nimblenote/nimblenote/releases/download/{github.rawTag}/nimblenote-{version}.exe',
	],
});
