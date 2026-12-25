export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vincelwt',
		repo: 'harmony',
	},
	urls: [
		'https://github.com/vincelwt/harmony/releases/download/{github.rawTag}/harmony-{version}-setup.exe',
	],
});
