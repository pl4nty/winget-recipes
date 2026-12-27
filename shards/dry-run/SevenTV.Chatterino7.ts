export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SevenTV',
		repo: 'chatterino7',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^Chatterino7\.Portable\.zip$/i,
	},
});
