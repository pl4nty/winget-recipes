export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'james-proxy',
		repo: 'james',
	},
	urls: [
		'https://github.com/james-proxy/james/releases/download/{github.rawTag}/james-setup-{version}.exe',
	],
});
