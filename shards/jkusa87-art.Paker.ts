export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jkusa87-art',
		repo: 'Paker',
	},
	urls: [
		'https://github.com/jkusa87-art/Paker/releases/download/v{version}/Paker-Setup-{version}.exe',
	],
});
