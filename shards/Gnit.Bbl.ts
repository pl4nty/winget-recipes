export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nehemiaharchives',
		repo: 'bbl',
		method: 'api-sort',
		assetRegex: /^(?:bbl\-windows\-x64\.exe|bbl\-\d+\.\d+\-windows\-x64\.msi)$/i,
	},
});
