export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Benisgo',
		repo: 'Symbolic11',
	},
	urls: [
		'https://github.com/Benisgo/Symbolic11/releases/download/{github.rawTag}/Symbolic11_R{version}.zip',
	],
});
