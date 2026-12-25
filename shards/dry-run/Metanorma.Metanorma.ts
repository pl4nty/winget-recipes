export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'metanorma',
		repo: 'packed-metanorma',
	},
	urls: [
		'https://github.com/metanorma/packed-metanorma/releases/download/v{version}/metanorma-setup-{version}-windows-ucrt64.msi',
	],
});
