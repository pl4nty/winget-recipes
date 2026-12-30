export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'browseros-ai',
		repo: 'BrowserOS',
		method: 'api-list',
		tagRegex: /^claw-server\/v/,
		perPage: 100,
		assetRegex: /^browseros-claw-server-rust-resources-windows-x64\.zip$/i,
	},
});
