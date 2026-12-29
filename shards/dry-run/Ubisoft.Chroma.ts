export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'ubisoft',
		repo: 'Chroma',
		method: 'api-latest',
		assetRegex: /^Chroma_setup\.exe$/i,
	},
});
