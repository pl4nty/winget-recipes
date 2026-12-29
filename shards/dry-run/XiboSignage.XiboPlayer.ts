export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'xibosignage',
		repo: 'xibo-dotnetclient',
		method: 'api-latest',
		assetRegex: /^xibo-client-v\d+-R[\d.]+-win32-x86\.msi$/i,
	},
});
