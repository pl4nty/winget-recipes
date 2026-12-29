export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'browseros-ai',
		repo: 'BrowserOS',
		method: 'api-list',
		tagRegex: /^v/,
		perPage: 100,
		assetRegex: /^BrowserOS_v[\d.]+_x64_installer\.exe$/i,
	},
});
