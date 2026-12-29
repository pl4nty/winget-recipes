export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'everyday3d',
		repo: 'tailwag',
	},
	urls: [
		'https://github.com/everyday3d/tailwag/releases/download/v{version}/TailWag-Setup-{version}.exe',
	],
});
