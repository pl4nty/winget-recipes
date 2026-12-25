export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'atphoxo',
		repo: 'PhoXo',
		method: 'api-latest',
		assetRegex: /^(?:phoxosee_\d+\.\d+\.\d+\.\d+\.exe)$/i,
	},
});
