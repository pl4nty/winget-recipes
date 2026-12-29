export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'veloxity343',
		repo: 'WattsLeft',
	},
	urls: [
		'https://github.com/veloxity343/WattsLeft/releases/download/v{version}/WattsLeft-{version}-win-x64.zip',
	],
});
