export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'awawa-dev',
		repo: 'HyperHDR',
		method: 'api-sort',
		assetRegex: /^(?:HyperHDR\-\d+\.\d+\.\d+\.\d+\-Windows\-AMD64\.exe)$/i,
	},
});
