export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quarto-dev',
		repo: 'quarto-cli',
	},
	urls: [
		'https://github.com/quarto-dev/quarto-cli/releases/download/v{version}/quarto-{version}-win.msi',
	],
});
