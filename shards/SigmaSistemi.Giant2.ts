export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SigmaSistemi',
		repo: 'giant2',
		method: 'api-list',
		assetRegex: /^Giant[\d.]*_setup\.msi$/i,
	},
});
