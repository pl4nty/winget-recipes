export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'stride3d',
		repo: 'stride',
		method: 'api-list',
		tagRegex: /^launcher-setup\//,
		perPage: 100,
		assetRegex: /^(?:StrideSetup-win-arm64\.msi|StrideSetup-win-x64\.msi)$/i,
	},
});
