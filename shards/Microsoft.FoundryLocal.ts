export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'Foundry-Local',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /^cli-preview-/,
		assetRegex: /^foundry-[\d.]+-win-(?:arm64|x64)\.msix$/i,
	},
	version: '{version}.0',
});
