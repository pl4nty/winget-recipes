export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QNapi',
		repo: 'qnapi',
	},
	urls: [
		'https://github.com/QNapi/qnapi/releases/download/{github.rawTag}/QNapi-{version}-setup.exe',
	],
});
