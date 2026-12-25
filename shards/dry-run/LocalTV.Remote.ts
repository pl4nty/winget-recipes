export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'creationsofm7',
		repo: 'localtv-remote',
	},
	urls: [
		'https://github.com/creationsofm7/localtv-remote/releases/download/v{version}/LocalTVRemote-Setup-{version}.exe',
	],
});
