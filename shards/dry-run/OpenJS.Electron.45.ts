export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'electron',
		repo: 'electron',
		method: 'api-sort',
		tagRegex: /^v(?=45\.)/,
		perPage: 100,
		assetRegex: /^electron-v[\d.]+-win32-(?:x64|arm64)\.zip$/,
	},
});
