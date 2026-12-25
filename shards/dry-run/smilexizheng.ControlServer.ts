export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'smilexizheng',
		repo: 'mobile-pc-control-server',
		method: 'api-sort',
		assetRegex: /-(x64|arm64)-setup\.exe$/i,
	},
});
