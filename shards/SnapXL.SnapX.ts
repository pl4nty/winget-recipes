export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SnapXL',
		repo: 'SnapX',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^SnapX-Release-Windows-.*-(X64|Arm64)\.msi$/i,
	},
});
