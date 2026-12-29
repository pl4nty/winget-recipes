export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'brave',
		repo: 'brave-browser',
		method: 'api-latest',
		assetRegex:
			/^(?:BraveOriginStandaloneNightlySetup32\.exe|BraveOriginStandaloneNightlySetupArm64\.exe|BraveOriginStandaloneNightlySetup\.exe|BraveOriginStandaloneSilentNightlySetup32\.exe|BraveOriginStandaloneSilentNightlySetupArm64\.exe|BraveOriginStandaloneSilentNightlySetup\.exe)$/i,
	},
});
