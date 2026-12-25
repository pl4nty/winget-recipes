export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'synfig',
		repo: 'synfig',
		method: 'api-latest',
		assetRegex: /^SynfigStudio-\d+(?:\.\d+)+-[\d.]+-win(?:32|64)-[0-9a-f]+\.exe$/i,
	},
});
