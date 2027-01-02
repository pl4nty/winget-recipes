export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PowerShell',
		repo: 'PowerShell',
		method: 'api-latest',
		assetRegex: /^PowerShell-[\d.]+\.msixbundle$/,
	},
	version: '{version}.0',
});
