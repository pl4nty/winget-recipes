export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'y-not-u',
		repo: 'tinycodes',
	},
	urls: [
		'https://github.com/y-not-u/tinycodes/releases/download/v{version}/TinyCodes-Setup-{version}.exe',
	],
});
