export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'davidondrej',
		repo: 'cloudroom',
		method: 'api-latest',
		assetRegex: /^Cloudroom-v\d+-x64\.exe$/i,
	},
});
