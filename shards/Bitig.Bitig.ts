export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sametgurtuna',
		repo: 'bitig',
	},
	urls: [
		'https://github.com/sametgurtuna/bitig/releases/download/{github.rawTag}/Bitig-Setup-{version}.exe',
	],
});
