export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'baulk',
		repo: 'baulk',
		method: 'api-latest',
		assetRegex:
			/^(?:BaulkSetup-arm64\.exe|BaulkSetup-x64\.exe|BaulkUserSetup-arm64\.exe|BaulkUserSetup-x64\.exe)$/i,
	},
});
