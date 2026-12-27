export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DROOdotFOO',
		repo: 'raxol',
		method: 'api-sort',
		tagRegex: /^raxol-cli-v(?=\d)/,
		perPage: 100,
		assetRegex: /^raxol_cli_windows\.exe$/i,
	},
});
