export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TwinTypeFont',
		repo: 'TwinType_Cloud_Client_Release',
		method: 'api-list',
		tagRegex: /^v(?=\d+(?:\.\d+)+$)/,
		assetRegex: /\.msi$/i,
	},
});
