export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Azure',
		repo: 'GuestProxyAgent',
		method: 'api-sort',
		assetRegex: /_GuestProxyAgent_(?:AMD64|ARM64)_[\d.]+\.msi$/i,
	},
});
