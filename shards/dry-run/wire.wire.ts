export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'wireapp',
		repo: 'wire-desktop',
		method: 'api-list',
		tagRegex: /^windows\//,
		perPage: 100,
		assetRegex: /^Wire-Setup\.exe$/i,
	},
});
