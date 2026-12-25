export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pdf-marin',
		repo: 'pdf-marin.github.io',
	},
	urls: [
		'https://github.com/pdf-marin/pdf-marin.github.io/releases/download/v{version}/PDF-MARIN-Setup-{version}.exe',
	],
});
