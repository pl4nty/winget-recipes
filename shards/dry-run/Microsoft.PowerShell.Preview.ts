export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'PowerShell',
		repo: 'PowerShell',
		method: 'api-list',
		kind: 'all',
		tagRegex: /-preview\./,
		perPage: 100,
		assetRegex: /^PowerShellPreview-[\d.]+-preview\.\d+\.msixbundle$/i,
	},
});
