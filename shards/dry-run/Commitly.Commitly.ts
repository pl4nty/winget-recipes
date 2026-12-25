export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'glconti',
		repo: 'commitly-hub',
	},
	urls: [
		'https://github.com/glconti/commitly-hub/releases/download/v{version}/Commitly-win-Setup.exe',
	],
});
