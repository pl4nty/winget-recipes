export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pgerke',
		repo: 'get-odassey',
		method: 'api-sort',
		assetRegex: /^Odassey_win_(?:x64|arm64)_v[\d.]+\.exe$/i,
	},
});
