export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yourmoln',
		repo: 'moligeek',
	},
	urls: [
		'https://github.com/yourmoln/moligeek/releases/download/{version}/moligeek.exe',
	],
});
