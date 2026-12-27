export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'metanorma',
		repo: 'packed-metanorma',
		tagRegex: /^v|-\d+$/,
	},
	urls: [
		'https://github.com/metanorma/packed-metanorma/releases/download/{github.rawTag}/metanorma-setup-{version}-windows-ucrt64.msi',
	],
});
